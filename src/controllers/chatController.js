// src/controllers/chatController.js
import db from '../models/index.js';
const { ChatMessage, ChatGroup, GroupMember, User } = db;
const { Op } = db.Sequelize;

// --- Helpers ---
const buildPrivateKey = (a, b) => {
  const [x, y] = [Number(a), Number(b)].sort((m, n) => m - n);
  return `private:${x}-${y}`;
};
const buildGroupKey = (groupId) => `group:${groupId}`;

// --- Conversation Normalizer ---
const normalizeConversation = (convo) => {
  if (!convo) return null;
  return {
    id: convo.id,
    type: convo.type,
    name: convo.name,
    description: convo.description || null,
    participants: convo.participants || [],
    lastMessage: convo.lastMessage || null,
    unreadCount: convo.unreadCount || 0,
    conversationKey: convo.conversationKey,
  };
};

// --- Controllers ---

/**
 * Start a conversation (private or group)
 */
export const startConversation = async (req, res) => {
  try {
    const { name, description, type, receiverId } = req.body;
    const io = req.app.get('io');

    // --- Private chat (1-on-1) ---
    if (receiverId) {
      const receiver = await User.findByPk(receiverId);
      if (!receiver) return res.status(404).json({ message: 'Receiver not found' });

      const conversationKey = buildPrivateKey(req.user.id, receiverId);
      const convo = normalizeConversation({
        id: receiver.id,
        name: receiver.name,
        type: 'private',
        participants: [{ id: req.user.id }, { id: receiver.id }],
        conversationKey,
      });

      io.to(conversationKey).emit('newConversation', convo);
      return res.status(201).json(convo);
    }

    // --- Group chat ---
    if (!name) return res.status(400).json({ message: 'Group name is required' });

    const group = await ChatGroup.create({
      name,
      description: description || null,
      type: type || 'group',
      createdBy: req.user.id,
    });

    const convo = normalizeConversation({
      id: group.id,
      name: group.name,
      type: 'group',
      description: group.description,
      participants: [{ id: req.user.id }],
      conversationKey: buildGroupKey(group.id),
    });

    io.to(convo.conversationKey).emit('newConversation', convo);
    res.status(201).json(convo);
  } catch (err) {
    console.error('startConversation error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all conversations for current user
 */
export const getUserConversations = async (req, res) => {
  try {
    const userId = req.user.id;

    // --- Group chats ---
    const groups = await ChatGroup.findAll({
      include: [
        {
          model: GroupMember,
          as: 'members',
          include: [{ model: User, attributes: ['id', 'name'] }],
        },
        {
          model: ChatMessage,
          as: 'messages',
          limit: 1,
          order: [['createdAt', 'DESC']],
          include: [{ model: User, as: 'sender', attributes: ['id', 'name'] }],
        },
      ],
    });

    const groupConvos = groups.map((g) =>
      normalizeConversation({
        id: g.id,
        name: g.name,
        type: 'group',
        description: g.description,
        participants: g.members.map((m) => m.User),
        lastMessage: g.messages[0] || null,
        conversationKey: buildGroupKey(g.id),
      })
    );

    // --- Private chats ---
    const rawPrivate = await ChatMessage.findAll({
      where: { [Op.or]: [{ senderId: userId }, { receiverId: userId }] },
      attributes: ['senderId', 'receiverId'],
    });

    const seenKeys = new Set();
    const privateConvos = [];

    for (const pc of rawPrivate) {
      const otherUserId = pc.senderId === userId ? pc.receiverId : pc.senderId;
      if (!otherUserId) continue;

      const key = buildPrivateKey(userId, otherUserId);
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      const otherUser = await User.findByPk(otherUserId, { attributes: ['id', 'name'] });
      if (!otherUser) continue;

      const lastMessage = await ChatMessage.findOne({
        where: {
          [Op.or]: [
            { senderId: userId, receiverId: otherUserId },
            { senderId: otherUserId, receiverId: userId },
          ],
        },
        include: [{ model: User, as: 'sender', attributes: ['id', 'name'] }],
        order: [['createdAt', 'DESC']],
      });

      privateConvos.push(
        normalizeConversation({
          id: otherUser.id,
          name: otherUser.name,
          type: 'private',
          participants: [{ id: userId }, { id: otherUser.id, name: otherUser.name }],
          lastMessage: lastMessage || null,
          conversationKey: key,
        })
      );
    }

    res.json({ groups: groupConvos, privateChats: privateConvos });
  } catch (err) {
    console.error('getUserConversations error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Send a message
 */
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, groupId, content } = req.body;
    if (!content) return res.status(400).json({ message: 'Message content is required' });
    if (!receiverId && !groupId) {
      return res.status(400).json({ message: 'Either receiverId or groupId is required' });
    }

    // Validate receiver/group
    if (receiverId && !(await User.findByPk(receiverId))) {
      return res.status(404).json({ message: 'Receiver not found' });
    }
    if (groupId && !(await ChatGroup.findByPk(groupId))) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Create message
    const message = await ChatMessage.create({
      senderId: req.user.id,
      receiverId: receiverId || null,
      groupId: groupId || null,
      content,
      status: 'sent',
    });

    const fullMessage = await ChatMessage.findByPk(message.id, {
      include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
    });

    const io = req.app.get('io');
    const conversationKey = groupId
      ? buildGroupKey(groupId)
      : buildPrivateKey(req.user.id, receiverId);

    const payload = { ...fullMessage.toJSON(), conversationKey };
    io.to(conversationKey).emit('newMessage', payload);

    res.status(201).json({ message: 'Message sent', data: payload });
  } catch (err) {
    console.error('sendMessage error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get messages in a conversation
 */
export const getMessages = async (req, res) => {
  try {
    const conversationId = req.params.id;
    const { type } = req.query;

    if (type === 'group') {
      const messages = await ChatMessage.findAll({
        where: { groupId: conversationId },
        include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
        order: [['createdAt', 'ASC']],
      });
      return res.json(messages.map((m) => ({ ...m.toJSON(), conversationKey: buildGroupKey(conversationId) })));
    }

    const messages = await ChatMessage.findAll({
      where: {
        [Op.or]: [
          { senderId: req.user.id, receiverId: conversationId },
          { senderId: conversationId, receiverId: req.user.id },
        ],
      },
      include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
      order: [['createdAt', 'ASC']],
    });

    res.json(messages.map((m) => ({ ...m.toJSON(), conversationKey: buildPrivateKey(req.user.id, conversationId) })));
  } catch (err) {
    console.error('getMessages error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Add a user to a group
 */
export const addToGroup = async (req, res) => {
  try {
    const { groupId, userId } = req.body;

    const group = await ChatGroup.findByPk(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const exists = await GroupMember.findOne({ where: { groupId, userId } });
    if (exists) return res.status(400).json({ message: 'User already in group' });

    await GroupMember.create({ groupId, userId });

    const updatedMembers = await GroupMember.findAll({
      where: { groupId },
      include: [{ model: User, as: 'user', attributes: ['id', 'name'] }],
    });

    res.json({
      message: `User ${userId} added to group ${groupId}`,
      participants: updatedMembers.map((m) => m.user),
    });
  } catch (err) {
    console.error('addToGroup error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Leave a group
 */
export const leaveGroup = async (req, res) => {
  try {
    const groupId = req.params.id;
    const userId = req.user.id;

    const membership = await GroupMember.findOne({ where: { groupId, userId } });
    if (!membership) return res.status(404).json({ message: 'User not in group' });

    await membership.destroy();
    res.json({ message: `User ${userId} left group ${groupId}` });
  } catch (err) {
    console.error('leaveGroup error:', err);
    res.status(500).json({ error: err.message });
  }
};
