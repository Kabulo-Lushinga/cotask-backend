import db from '../models/index.js';
import { generateTaskPDF } from '../services/pdfService.js';
const User = db.Users;
const Task = db.Tasks;
const Report = db.Reports;

// Utility function to save reports to DB
const saveReport = async (type, data, generatedBy, employeeId = null) => {
  return await Report.create({
    type,
    data,
    generatedBy,
    employeeId,
  });
};

export const generateAdminReport = async (req, res) => {
  try {
    const totalEmployees = await User.count({ where: { role: 'employee' } });
    const totalTasks = await Task.count();
    const completedTasks = await Task.count({ where: { status: 'completed' } });
    const pendingTasks = await Task.count({ where: { status: 'pending' } });

    const reportData = {
      totalEmployees,
      totalTasks,
      completedTasks,
      pendingTasks,
    };

    await saveReport('admin', reportData, req.user.id); // Save the report

    res.status(200).json(reportData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const generateEmployeeReport = async (req, res) => {
  try {
    const employeeId = parseInt(req.params.id);
    const requesterId = req.user.id;
    const role = req.user.role;

    // Only the employee or an admin can view this report
    if (role !== 'admin' && requesterId !== employeeId) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    const tasks = await Task.findAll({ where: { assigned_to: employeeId } });

    const reportData = {
      employeeId,
      totalTasks: tasks.length,
      completedTasks: tasks.filter(task => task.status === 'completed').length,
      pendingTasks: tasks.filter(task => task.status === 'pending').length,
    };

    await saveReport('employee', reportData, requesterId, employeeId); // Save it

    res.status(200).json(reportData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllReports = async (req, res) => {
  try {
    const reports = await Report.findAll({ order: [['createdAt', 'DESC']] });
    res.status(200).json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReportsByType = async (req, res) => {
  const { type } = req.params;

  if (!['admin', 'employee'].includes(type)) {
    return res.status(400).json({ message: 'Invalid report type' });
  }

  try {
    const reports = await Report.findAll({
      where: { type },
      order: [['createdAt', 'DESC']],
    });

    res.status(200).json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReportById = async (req, res) => {
  try {
    const report = await Report.findByPk(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    res.status(200).json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteReport = async (req, res) => {
  try {
    const report = await Report.findByPk(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    await report.destroy();
    res.status(200).json({ message: 'Report deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const exportReportsAsPDF = async (req, res) => {
  try {
    const reports = await Report.findAll({
      order: [['createdAt', 'DESC']],
    });

    const formattedData = reports.map((report, index) => ({
      index: index + 1,
      type: report.type,
      generatedBy: report.generatedBy,
      createdAt: report.createdAt,
      ...report.data
    }));

    const pdfBuffer = await generateTaskPDF(formattedData, 'System Reports');

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename=system-reports.pdf',
    });

    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ message: 'Failed to export PDF', error: err.message });
  }
};
