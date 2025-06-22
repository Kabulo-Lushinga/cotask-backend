import db from '../models/index.js';
const User = db.Users;
const Task = db.Tasks;

export const generateAdminReport = async (_req, res) => {
  try {
    const totalEmployees = await User.count({ where: { role_id: 'employee' } });
    const totalTasks = await Task.count();
    const completedTasks = await Task.count({ where: { status: 'completed' } });
    const pendingTasks = await Task.count({ where: { status: 'pending' } });

    res.status(200).json({
      totalEmployees,
      totalTasks,
      completedTasks,
      pendingTasks
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const generateEmployeeReport = async (req, res) => {
  try {
    const employeeId = req.params.id;
    const tasks = await Task.findAll({ where: { assigned_to: employeeId } });
    
    if (!tasks.length) {
      return res.status(404).json({ message: 'No tasks found for this employee' });
    }

    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    const pendingTasks = tasks.filter(task => task.status === 'pending').length;

    res.status(200).json({
      employeeId,
      totalTasks: tasks.length,
      completedTasks,
      pendingTasks
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};