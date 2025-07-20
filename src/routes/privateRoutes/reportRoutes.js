import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';
import {
  generateAdminReport,
  generateEmployeeReport,
  getAllEmployeeReports,
  getEmployeeReportById,
  getAllAdminReports,
  getAdminReportById
} from '../../controllers/reportController.js';
import { generateTaskPDF } from '../../services/pdfService.js';
const router = express.Router();

// Admin-only report (live generation)
router.get('/admin', authorizeRoles('admin'), generateAdminReport);

// Admin: view saved admin reports
router.get('/admin/history', authorizeRoles('admin'), getAllAdminReports);

router.get('/admin/history/:id', authorizeRoles('admin'), getAdminReportById);

// Employee report (live generation)
router.get('/employee/:id', generateEmployeeReport);

// Admin: view saved employee reports
router.get('/employee/history', authorizeRoles('admin'), getAllEmployeeReports);

router.get('/employee/history/:id', authorizeRoles('admin'), getEmployeeReportById);

router.get('/export/pdf', authorizeRoles('admin', 'supervisor'), exportReportsAsPDF);

export default router;
