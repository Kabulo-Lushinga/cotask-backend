import db from '../models/index.js';
import { Op } from 'sequelize';
const { AuditLog, Users } = db;

// GET logs with filters + pagination
export const getAuditLogs = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      action,
      entityType,
      userId,
      search,
      fromDate,
      toDate
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    if (action) where.action = action;
    if (entityType) where.entityType = entityType;
    if (userId) where.userId = userId;

    // Date range filter
    if (fromDate && toDate) {
      where.createdAt = {
        [Op.between]: [new Date(fromDate), new Date(toDate)]
      };
    }

    // Keyword search in old/new values
    if (search) {
      where[Op.or] = [
        { oldValue: { [Op.like]: `%${search}%` } },
        { newValue: { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows } = await AuditLog.findAndCountAll({
      where,
      include: [{ model: Users, attributes: ['id', 'username'] }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.status(200).json({
      total: count,
      page: parseInt(page),
      pageSize: parseInt(limit),
      logs: rows
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Count logs by action (summary)
export const getLogSummary = async (_req, res) => {
  try {
    const logs = await AuditLog.findAll({
      attributes: [
        'action',
        [db.Sequelize.fn('COUNT', db.Sequelize.col('action')), 'count']
      ],
      group: ['action'],
      order: [[db.Sequelize.literal('count'), 'DESC']]
    });

    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
