// src/routes/privateRoutes/taskRoutes.js
import express from 'express';
import {
  assignTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  restoreTask
} from '../../controllers/taskController.js';

import { authenticate } from '../../middleware/authMiddleware.js';
import { auditLogger } from '../../middleware/auditLoggerMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';

const router = express.Router();

//  Apply authentication
router.use(authenticate);

//  Apply audit logging for all routes in this group
router.use(auditLogger('task_action'));

//  GET all tasks
router.get('/', getAllTasks);

//  GET task by ID
router.get('/:id', getTaskById);

//  Create new task
router.post('/', authorizeRoles('admin', 'supervisor'), assignTask);

//  Update task
router.put('/:id', authorizeRoles('admin', 'supervisor'), updateTask);

//  Soft-delete task
router.delete('/:id', authorizeRoles('admin', 'supervisor'), deleteTask);

//  Restore soft-deleted task
router.post('/:id/restore', authorizeRoles('admin'), restoreTask);

//  Catch-all
router.use((req, res) => {
  res.status(404).json({ message: 'Task route not found' });
});

export default router;
