import express from 'express';
import {
  startConversation,
  getUserConversations,
  sendMessage,
  getMessages,
  addToGroup,
  leaveGroup
} from '../controllers/chatController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/start', verifyToken, startConversation);     // Create 1-1 or group
router.get('/my', verifyToken, getUserConversations);      // List my conversations
router.post('/send', verifyToken, sendMessage);            // Send message
router.get('/:id/messages', verifyToken, getMessages);     // Get messages
router.post('/group/add', verifyToken, addToGroup);        // Add users to group
router.delete('/group/:id/leave', verifyToken, leaveGroup); // Leave group

export default router;
// router.use((req, res, next) => {
//   res.status(404).json({ message: 'Not Found' });