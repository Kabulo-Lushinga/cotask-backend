// src/routes/privateRoutes/employeeRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('employee'));

router.get('/tasks', (req, res) => {
  res.json({ message: `Welcome Employee ${req.user.email}` });
});

export default router;
