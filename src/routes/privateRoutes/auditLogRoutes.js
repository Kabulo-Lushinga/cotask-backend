import express from 'express';
import {
  getAuditLogs,
  getLogSummary
} from '../controllers/auditLogController.js';

import { verifyToken } from '../middlewares/authMiddleware.js';
import { authorizeRoles } from '../middlewares/authorizeMiddleware.js';

const router = express.Router();

// Only admins/auditors can access logs
router.get('/', verifyToken, authorizeRoles('admin'), getAuditLogs);
router.get('/summary', verifyToken, authorizeRoles('admin'), getLogSummary);

export default router;
// router.use((req, res, next) => {