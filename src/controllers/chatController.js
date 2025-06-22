import db from '../models/index.js';
const { Users, Conversation, ConversationParticipant, Message } = db;

// -----------------------------
// Conversations
// -----------------------------

// ✅ Create 1-to-1 or group conversation
export const startConversation = async (req, res) => {
  const { userIds, isGroup, name } = req.body;
  const creatorId = req.user.id;

  try {
    let conversation;

    if (!isGroup && userIds.length === 1) {
      const existing = await Conversation.findOne({
        where: { isGroup: false },
        include: [
          {
            model: ConversationParticipant,
            where: { userId: [creatorId, userIds[0]] }
          }
        ]
      });

      if (existing) return res.json(existing);
    }

    // Create new conversation
    conversation = await Conversation.create({
      isGroup,
      name: isGroup ? name : null
    });

    const participants = [...userIds, creatorId].map(userId => ({
      conversationId: conversation.id,
      userId
    }));

    await ConversationParticipant.bulkCreate(participants);

    res.status(201).json(conversation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ List conversations for the current user
export const getUserConversations = async (req, res) => {
  try {
    const userId = req.user.id;

    const conversations = await Conversation.findAll({
      include: [
        {
          model: ConversationParticipant,
          where: { userId }
        },
        {
          model: Message,
          limit: 1,
          order: [['createdAt', 'DESC']],
          separate: true
        }
      ],
      order: [['updatedAt', 'DESC']]
    });

    res.status(200).json(conversations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// (Optional) Add users to a group
export const addToGroup = async (req, res) => {
  const { conversationId, userIds } = req.body;
  try {
    const participants = userIds.map(userId => ({
      conversationId,
      userId
    }));

    await ConversationParticipant.bulkCreate(participants);
    res.status(200).json({ message: 'Users added to group.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// (Optional) Remove self from group
export const leaveGroup = async (req, res) => {
  try {
    await ConversationParticipant.destroy({
      where: { conversationId: req.params.id, userId: req.user.id }
    });
    res.status(200).json({ message: 'You left the group.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// -----------------------------
// Messages
// -----------------------------

// ✅ Send a message
export const sendMessage = async (req, res) => {
  const { conversationId, content } = req.body;
  const senderId = req.user.id;

  try {
    const message = await Message.create({ conversationId, senderId, content });

    req.io.to(`chat:${conversationId}`).emit('new-message', {
      id: message.id,
      senderId,
      content,
      conversationId,
      createdAt: message.createdAt,
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get all messages in a conversation
export const getMessages = async (req, res) => {
  try {
    const messages = await Message.findAll({
      where: { conversationId: req.params.id },
      include: [{ model: Users, attributes: ['id', 'username', 'avatarURL'] }],
      order: [['createdAt', 'ASC']]
    });

    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ Delete a message
export const deleteMessage = async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found' });

    await message.destroy();
    req.io.to(`chat:${message.conversationId}`).emit('message-deleted', message.id);

    res.status(200).json({ message: 'Message deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};