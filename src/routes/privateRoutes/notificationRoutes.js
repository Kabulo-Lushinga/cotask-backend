// routes/notifications/notificationRoutes.js
import express from 'express';
import {
  getMyNotifications,
  getNotificationById,
  markNotificationAsRead,
  deleteNotification,
  getUnreadCount,
  markAllAsRead,
  clearAllNotifications,
} from '../../controllers/notificationController.js';

import { authenticate } from '../../middleware/authMiddleware.js';
import { auditLogger } from '../../middleware/auditLoggerMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(auditLogger('notification_action'));

router.get('/', getMyNotifications);
router.get('/:id', getNotificationById);
router.put('/:id/read', markNotificationAsRead);
router.delete('/:id', deleteNotification);
router.get('/count/unread', getUnreadCount);
router.put('/mark-all-read', markAllAsRead);
router.delete('/clear-all', clearAllNotifications);

router.use((req, res) => {
  res.status(404).json({ message: 'Notification route not found' });
});

export default router;
