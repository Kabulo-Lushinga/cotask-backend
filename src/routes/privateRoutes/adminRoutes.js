// src/routes/privateRoutes/adminRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('admin'));

router.get('/dashboard', (req, res) => {
  const email = req.user && req.user.email ? req.user.email : 'Unknown';
  res.json({ message: `Welcome Admin ${email}` });
});

export default router;
// This route is protected and only accessible by users with the 'admin' role.
// It can be expanded with more admin-specific functionalities as needed.