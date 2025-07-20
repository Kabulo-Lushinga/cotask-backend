// src/routes/privateRoutes/adminRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';
import { createUser, getAllEmployees, getAllUsers, getEmployeeById, promoteEmployee, demoteEmployee, updateEmployee, deleteEmployee } from '../../controllers/userController.js'; // src/routes/privateRoutes/adminRoutes.js
import { assignTask, getAllTasks, updateTask, deleteTask } from '../../controllers/taskController.js'; // src/routes/privateRoutes/adminRoutes.js
import { generateAdminReport } from '../../controllers/reportController.js'; // src/routes/privateRoutes/adminRoutes.js
import { getAllComments, deleteComment } from '../../controllers/commentController.js'; // src/routes/privateRoutes/adminRoutes.js
import { sendNotification, getAllNotifications } from '../../controllers/notificationController.js'; // src/routes/privateRoutes/adminRoutes.js
const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('admin'));

// ✅ Dashboard Welcome
router.get('/dashboard', (req, res) => {
  const email = req.user?.email || 'Unknown';
  res.json({ message: `Welcome Admin ${email}` });
});

//User & Employee Management

// Create a new user
router.post('/users', createUser);

router.get('/users', getAllUsers); // Get all users (including admins)

// Get employees & supervisors only (exclude admins)
router.get('/employees', getAllEmployees);

// Get user by ID
router.get('/employees/:id', getEmployeeById);

// Promote / Demote
router.put('/users/:id/promote', promoteEmployee);

router.put('/users/:id/demote', demoteEmployee);

// Update user
router.put('/users/:id', updateEmployee);

// Delete user
router.delete('/users/:id', deleteEmployee);


/* ========== Task Management ========== */

// Assign a new task
router.post('/tasks', assignTask);

router.get('/tasks', getAllTasks); // Get all tasks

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