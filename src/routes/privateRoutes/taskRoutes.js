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

import { protect } from '../middlewares/authMiddleware.js';
import { auditLogger } from '../middlewares/auditLogger.js';
import { validateTask } from '../middlewares/authorizeMiddleware.js';

const router = express.Router();
const { validateTaskCreation, validateTaskUpdate } = validateTask;

// ✅ Protect all routes
router.use(protect);

// ✅ Log all task actions
router.use(auditLogger('task_action'));

// ✅ Routes
router.get('/tasks', getAllTasks);
router.get('/tasks/:id', getTaskById);
router.post('/tasks', validateTaskCreation, assignTask);
router.put('/tasks/:id', validateTaskUpdate, updateTask);
router.delete('/tasks/:id', deleteTask);
router.post('/tasks/:id/restore', restoreTask);

// ✅ 404 fallback for unmatched task routes
router.use((req, res) => {
  res.status(404).json({ message: 'Task route not found' });
});

export default router;
