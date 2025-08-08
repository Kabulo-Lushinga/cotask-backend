import { Op } from 'sequelize';
import db from '../models/index.js';
const Task = db.Task;
const User = db.User;
const Notification = db.Notification; // ✅ Add this

// Helper: Get all employee IDs under a supervisor
const getTeamMemberIds = async (supervisorId) => {
  const teamMembers = await User.findAll({ where: { supervisor_id: supervisorId } });
  return teamMembers.map(member => member.id);
};

// Assign Task
export const assignTask = async (req, res) => {
  try {
    const { title, description, assigned_to, due_date } = req.body;
    const assigner = req.user;

    const assignee = await User.findByPk(assigned_to);
    if (!assignee) {
      return res.status(404).json({ message: 'Assigned user not found' });
    }

    // Role-based restriction
    if (assigner.role === 'supervisor') {
      if (assignee.supervisor_id !== assigner.id) {
        return res.status(403).json({ message: 'Supervisors can only assign tasks to their team members' });
      }
    } else if (assigner.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins or supervisors can assign tasks' });
    }

    // Create task
    const task = await Task.create({ title, description, assigned_to, due_date });

// Send notification
// await Notification.create({
//   toUserId: assigned_to,
//   title: 'New Task Assigned',
//   message: `You have been assigned a new task: "${title}" by ${assigner.name || 'Management'}.`,
// });

 // Create notification in DB
    // const notification = await Notification.create({
    //   toUserId: assigned_to,
    //   title: 'New Task Assigned',
    //   message: `You have been assigned a new task: "${title}" by ${assigner.name || 'Management'}.`,
    // });
    const notification = await Notification.create({
      toUserId: assigned_to,
      title: 'New Task Assigned',
      message: `"${title} : ${description}."`,

    });

      // 🔔 Emit real-time notification
    if (req.io) {
      req.io.sendNotificationToUser(assigned_to, {
        id: notification.id,
        title: notification.title,
        message: notification.message,
        description: task.description,
        createdAt: notification.createdAt,
        type: 'task',
      });
    }

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get All Tasks (with search, pagination & filtering)
export const getAllTasks = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    const where = {};

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    if (req.user.role === 'employee') {
      where.assigned_to = req.user.id;
    } else if (req.user.role === 'supervisor') {
      const teamMemberIds = await getTeamMemberIds(req.user.id);
      where.assigned_to = { [Op.in]: teamMemberIds };
    }

    const { count, rows } = await Task.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json({
      tasks: rows,
      total: count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
      pageSize: parseInt(limit),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Single Task (role-check can be added if needed)
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.status(200).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Task (authorize based on role and assignment)
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const user = req.user;

    if (
      user.role === 'employee' && task.assigned_to !== user.id ||
      user.role === 'supervisor' && !(await getTeamMemberIds(user.id)).includes(task.assigned_to)
    ) {
      return res.status(403).json({ message: 'Forbidden: You cannot update this task' });
    }

    await task.update(req.body);
    res.status(200).json({ message: 'Task updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Task (with role-based control)
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const user = req.user;

    if (
      user.role === 'employee' && task.assigned_to !== user.id ||
      user.role === 'supervisor' && !(await getTeamMemberIds(user.id)).includes(task.assigned_to)
    ) {
      return res.status(403).json({ message: 'Forbidden: You cannot delete this task' });
    }

    await task.destroy(); // soft delete
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Restore Task (admin only)
export const restoreTask = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can restore tasks' });
    }

    const restored = await Task.restore({ where: { id: req.params.id } });
    if (!restored) return res.status(404).json({ message: 'Task not found or already active' });

    res.status(200).json({ message: 'Task restored successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
