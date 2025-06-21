// src/routes/privateRoutes/supervisorRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { authorizeRoles } from '../../middleware/authorizeMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('supervisor'));

router.get('/overview', (req, res) => {
  res.json({ message: `Welcome Supervisor ${req.user.email}` });
});

export default router;
// This route is protected and only accessible by users with the 'supervisor' role.
// It can be expanded with more supervisor-specific functionalities as needed.