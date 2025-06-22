// routes/taskRoutes.js
import { auditLogger } from '../middlewares/auditLogger.js';
import express from 'express';
import {
  assignTask,
  getAllTasks,
  updateTask,
  deleteTask,
} from '../../controllers/taskController.js';
const router = express.Router();

// taskRoutes.js (or similar)
router.get('/tasks', getAllTasks);
router.get('/tasks/:id', getTaskById);
router.post('/tasks', assignTask);
router.put('/tasks/:id', updateTask);
router.delete('/tasks/:id', deleteTask);
router.post('/tasks/:id/restore', restoreTask); // Optional soft-restore
router.use(auditLogger('task_action')); // Log all task actions
router.use((req, res, next) => {
  res.status(404).json({ message: 'Not Found' });
});