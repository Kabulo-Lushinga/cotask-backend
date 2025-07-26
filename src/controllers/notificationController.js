import db from '../models/index.js';
const { Notification, User } = db;

// Send Notification
export const sendNotification = async (req, res) => {
  try {
    const { toUserId, title, message } = req.body;

    if (!toUserId || !title || !message) {
      return res.status(400).json({ message: 'toUserId, title, and message are required' });
    }

    // Optional: Check if user exists
    const user = await User.findByPk(toUserId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const notification = await Notification.create({ toUserId, title, message });
    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Notifications (sorted by latest, with user info)
export const getAllNotifications = async (_req, res) => {
  try {
    const notifications = await Notification.findAll({
      order: [['createdAt', 'DESC']],
      include: { model: User, attributes: ['id', 'name', 'email'] },
    });
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Notification by ID (with user info)
export const getNotificationById = async (req, res) => {
  try {
    const notification = await Notification.findByPk(req.params.id, {
      include: { model: User, attributes: ['id', 'name', 'email'] },
    });

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    res.status(200).json(notification);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Notifications for the Logged-In User
export const getMyNotifications = async (req, res) => {
  try {
    const userId = req.user.id;

    const notifications = await Notification.findAll({
      where: { toUserId: userId },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Mark Notification as Read
export const markNotificationAsRead = async (req, res) => {
  try {
    const userId = req.user.id;
    const notificationId = req.params.id;

    const notification = await Notification.findOne({
      where: { id: notificationId, toUserId: userId },
    });

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    notification.read = true;
    await notification.save();

    res.status(200).json({ message: 'Marked as read', notification });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Notification
export const deleteNotification = async (req, res) => {
  try {
    const userId = req.user.id;
    const notificationId = req.params.id;

    const notification = await Notification.findOne({
      where: { id: notificationId, toUserId: userId },
    });

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    await notification.destroy();
    res.status(200).json({ message: 'Notification deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.id;
    const count = await Notification.count({
      where: { toUserId: userId, read: false },
    });
    res.status(200).json({ unreadCount: count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const markAllAsRead = async (req, res) => {
  try {
    const userId = req.user.id;
    await Notification.update(
      { read: true },
      { where: { toUserId: userId, read: false } }
    );
    res.status(200).json({ message: 'All marked as read' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Clear All Notifications for the Logged-In User
export const clearAllNotifications = async (req, res) => {
  try {
    const userId = req.user.id;

    await Notification.destroy({ where: { toUserId: userId } });
    res.status(200).json({ message: 'All notifications cleared' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};