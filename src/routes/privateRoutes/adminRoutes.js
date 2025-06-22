// src/routes/privateRoutes/adminRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';
import { createUser, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee } from '../../controllers/userController.js'; // src/routes/privateRoutes/adminRoutes.js
import { assignTask, getAllTasks, updateTask, deleteTask } from '../../controllers/taskController.js'; // src/routes/privateRoutes/adminRoutes.js
import { generateAdminReport } from '../../controllers/reportController.js'; // src/routes/privateRoutes/adminRoutes.js
import { getAllComments, deleteComment } from '../../controllers/commentController.js'; // src/routes/privateRoutes/adminRoutes.js
import { sendNotification, getAllNotifications } from '../../controllers/notificationController.js'; // src/routes/privateRoutes/adminRoutes.js
const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('admin'));

router.get('/dashboard', (req, res) => {
  const email = req.user && req.user.email ? req.user.email : 'Unknown';
  res.json({ message: `Welcome Admin ${email}` });
});

/* ========== Employee Management ========== */

// Create new employee
router.post('/employees', createUser);

// Get all employees
router.get('/employees', getAllEmployees);

// Get one employee by ID
router.get('/employees/:id', getEmployeeById);

// Update employee info
router.put('/employees/:id', updateEmployee);

// Delete an employee
router.delete('/employees/:id', deleteEmployee);

/* ========== Task Management ========== */

// Assign a new task
router.post('/tasks', assignTask);

// Get all tasks
router.get('/tasks', getAllTasks);

// Update a task
router.put('/tasks/:id', updateTask);

// Delete a task
router.delete('/tasks/:id', deleteTask);

/* ========== Reporting ========== */

// Generate a report (e.g., daily/weekly/monthly tasks completed)

router.get('/reports', generateAdminReport);

/* ========== Comment Management ========== */
router.get('/comments', getAllComments);         // View all comments

router.delete('/comments/:id', deleteComment);   // Delete or moderate a comment

/* ========== Notifications ========== */
router.post('/notifications', sendNotification);     // Admin sends notifications

router.get('/notifications', getAllNotifications);   // Admin views all notifications sent

export default router;
// This route is protected and only accessible by users with the 'admin' role.
// It can be expanded with more admin-specific functionalities as needed.