import db from '../models/index.js';
const { ChatMessage, ChatGroup, User } = db;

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
      return res.status(201).json({ message: 'Private conversation ready', receiver });
    }

    // Group chat
    if (!name) {
      return res.status(400).json({ message: 'Group name is required' });
    }

    const group = await ChatGroup.create({
      name,
      description: description || null,
      type: type || 'private',
      createdBy: req.user.id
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
    // Groups the user created or is in (for now, only creator)
    const groups = await ChatGroup.findAll({
      where: { createdBy: req.user.id }
    });

    // Private messages — find distinct receiverIds & senderIds
    const privateChats = await ChatMessage.findAll({
      where: {
        [db.Sequelize.Op.or]: [
          { senderId: req.user.id },
          { receiverId: req.user.id }
        ]
      },
      attributes: ['senderId', 'receiverId'],
      group: ['senderId', 'receiverId']
    });

    res.json({ groups, privateChats });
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
      return res.status(400).json({ message: 'Either receiverId or groupId is required' });
    }

    // For private messages, ensure receiver exists
    if (receiverId) {
      const receiver = await User.findByPk(receiverId);
      if (!receiver) {
        return res.status(404).json({ message: 'Receiver not found' });
      }
    }

    // For group messages, ensure group exists
    if (groupId) {
      const group = await ChatGroup.findByPk(groupId);
      if (!group) {
        return res.status(404).json({ message: 'Group not found' });
      }
    }

    const message = await ChatMessage.create({
      senderId: req.user.id,
      receiverId: receiverId || null,
      groupId: groupId || null,
      content,
      status: 'sent'
    });

    res.status(201).json({ message: 'Message sent', data: message });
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
      // Messages for group chat
      const messages = await ChatMessage.findAll({
        where: { groupId: conversationId },
        include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
        order: [['createdAt', 'ASC']]
      });
      return res.json(messages);
    } else {
      // Messages for private chat
      const messages = await ChatMessage.findAll({
        where: {
          [db.Sequelize.Op.or]: [
            { senderId: req.user.id, receiverId: conversationId },
            { senderId: conversationId, receiverId: req.user.id }
          ]
        },
        include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
        order: [['createdAt', 'ASC']]
      });
      return res.json(messages);
    }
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

    // In a real app, you'd have a GroupMembers table. For now, allow only creator to send group messages.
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
    // For now, just a placeholder
    res.json({ message: `User ${req.user.id} left group ${groupId} (placeholder)` });
  } catch (err) {
    console.error('leaveGroup error:', err);
    res.status(500).json({ error: err.message });
  }
};
