// src/routes/privateRoutes/userRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';
import { updateFullName } from '../../controllers/userController.js'; 

const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('employee', 'supervisor', 'admin'));

// ✅ Dashboard Welcome
router.get('/dashboard', (req, res) => {
  const email = req.user?.email || 'Unknown';
  res.json({ message: `Welcome ${req.user.role} ${email}` });
});

// PATCH /api/user/editname - update user's full name with 14-day restriction
router.patch('/editname', updateFullName);

export default router;