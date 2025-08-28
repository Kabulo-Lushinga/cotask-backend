import db from '../models/index.js';
const { ChatMessage, ChatGroup, User } = db;
const { Op } = db.Sequelize;

/**
 * Start a conversation (1-on-1 or group)
 */
export const startConversation = async (req, res) => {
  try {
    const { name, description, type, receiverId } = req.body;

    // Private chat (1-on-1)
    if (receiverId) {
      const receiver = await User.findByPk(receiverId);
      if (!receiver) {
        return res.status(404).json({ message: 'Receiver not found' });
      }
      return res.status(201).json({
        message: 'Private conversation ready',
        participants: [req.user.id, receiverId],
      });
    }

    // Group chat
    if (!name) {
      return res.status(400).json({ message: 'Group name is required' });
    }

    const group = await ChatGroup.create({
      name,
      description: description || null,
      type: type || 'group',
      createdBy: req.user.id,
    });

    res.status(201).json({ message: 'Group created', group });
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

    // --- Groups with last message ---
    const groups = await ChatGroup.findAll({
      include: [
        {
          model: ChatMessage,
          as: 'messages',
          limit: 1,
          order: [['createdAt', 'DESC']],
          include: [{ model: User, as: 'sender', attributes: ['id', 'name'] }]
        }
      ]
    });

    const groupConvos = groups.map(g => ({
      id: g.id,
      name: g.name,
      type: 'group',
      description: g.description,
      lastMessage: g.messages[0] || null,
      unreadCount: 0, // TODO: add real tracking
      participants: [] // optional if you have group-user table
    }));

    // --- Private chats (pair conversations) ---
    const rawPrivate = await ChatMessage.findAll({
      where: { [Op.or]: [{ senderId: userId }, { receiverId: userId }] },
      attributes: ['senderId', 'receiverId'],
      group: ['senderId', 'receiverId']
    });

    const privateConvos = await Promise.all(
      rawPrivate.map(async pc => {
        const otherUserId = pc.senderId === userId ? pc.receiverId : pc.senderId;
        const otherUser = await User.findByPk(otherUserId, {
          attributes: ['id', 'name']
        });

        const lastMessage = await ChatMessage.findOne({
          where: {
            [Op.or]: [
              { senderId: userId, receiverId: otherUserId },
              { senderId: otherUserId, receiverId: userId }
            ]
          },
          include: [{ model: User, as: 'sender', attributes: ['id', 'name'] }],
          order: [['createdAt', 'DESC']]
        });

        return {
          id: otherUser.id,
          name: otherUser.name,
          type: 'private',
          participants: [{ id: userId }, { id: otherUser.id }],
          lastMessage: lastMessage || null,
          unreadCount: 0
        };
      })
    );

    res.json({ groups: groupConvos, privateChats: privateConvos });
  } catch (err) {
    console.error('getUserConversations error:', err);
    res.status(500).json({ error: err.message });
  }
};


/**
 * Send a message (private or group)
 */
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, groupId, content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Message content is required' });
    }
    if (!receiverId && !groupId) {
      return res
        .status(400)
        .json({ message: 'Either receiverId or groupId is required' });
    }

    // Validate receiver
    if (receiverId) {
      const receiver = await User.findByPk(receiverId);
      if (!receiver) {
        return res.status(404).json({ message: 'Receiver not found' });
      }
    }

    // Validate group
    if (groupId) {
      const group = await ChatGroup.findByPk(groupId);
      if (!group) {
        return res.status(404).json({ message: 'Group not found' });
      }
    }

    // Save message
    const message = await ChatMessage.create({
      senderId: req.user.id,
      receiverId: receiverId || null,
      groupId: groupId || null,
      content,
      status: 'sent',
    });

    // Include sender details
    const fullMessage = await ChatMessage.findByPk(message.id, {
      include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
    });

    // Emit via Socket.IO
    const io = req.app.get('io');

    if (groupId) {
      io.to(`chat:${groupId}`).emit('newMessage', fullMessage);
    } else if (receiverId) {
      const privateRoom = `chat:${[req.user.id, receiverId].sort().join('-')}`;
      io.to(privateRoom).emit('newMessage', fullMessage);
    }

    res.status(201).json({ message: 'Message sent', data: fullMessage });
  } catch (err) {
    console.error('sendMessage error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get messages in a conversation or group
 */
export const getMessages = async (req, res) => {
  try {
    const conversationId = req.params.id;
    const { type } = req.query; // "private" or "group"

    if (type === 'group') {
      const messages = await ChatMessage.findAll({
        where: { groupId: conversationId },
        include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
        order: [['createdAt', 'ASC']],
      });
      return res.json(messages);
    }

    // Private chat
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

    res.json(messages);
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

    // TODO: add GroupMembers table
    res.json({ message: `User ${userId} added to group ${groupId} (placeholder)` });
  } catch (err) {
    console.error('addToGroup error:', err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Leave group
 */
export const leaveGroup = async (req, res) => {
  try {
    const groupId = req.params.id;
    // TODO: implement GroupMembers logic
    res.json({ message: `User ${req.user.id} left group ${groupId} (placeholder)` });
  } catch (err) {
    console.error('leaveGroup error:', err);
    res.status(500).json({ error: err.message });
  }
};
