import db from '../models/index.js';
const Notification = db.Notifications;

export const sendNotification = async (req, res) => {
  try {
    const { toUserId, title, message } = req.body;
    const notification = await Notification.create({ toUserId, title, message });
    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllNotifications = async (_req, res) => {
  try {
    const notifications = await Notification.findAll();
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getNotificationById = async (req, res) => {
  try {
    const notification = await Notification.findByPk(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    res.status(200).json(notification);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};  