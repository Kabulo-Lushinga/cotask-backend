// src/routes/privateRoutes/chatRoutes.js

import express from 'express';
import {
  startConversation,
  getUserConversations,
  sendMessage,
  getMessages,
  addToGroup,
  leaveGroup
} from '../../controllers/chatController.js';
import { verifyToken } from '../../middlewares/authMiddleware.js';

const router = express.Router();

// 🔒 Protect all chat routes
router.use(verifyToken);

// 🧵 Conversations
router.post('/start', startConversation);           // Create 1-on-1 or group
router.get('/my', getUserConversations);            // List conversations
router.post('/group/add', addToGroup);              // Add users to group
router.delete('/group/:id/leave', leaveGroup);      // Leave group

// 💬 Messages
router.post('/send', sendMessage);                  // Send message
router.get('/:id/messages', getMessages);           // Get messages in conversation

// 🚫 Fallback for unmatched chat routes
router.use((req, res) => {
  res.status(404).json({ message: 'Chat route not found' });
});

export default router;
