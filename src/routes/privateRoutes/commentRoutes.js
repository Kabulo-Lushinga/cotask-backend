import express from 'express';
import {
  createComment,
  getAllComments,
  getCommentById,
  updateComment,
  deleteComment,
  restoreComment
} from '../../services/commentService.js'; // or ../controllers if separated

import { protect } from '../../middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getAllComments);            // optional: restrict to admin
router.get('/:id', getCommentById);
router.post('/', createComment);
router.put('/:id', updateComment);
router.delete('/:id', deleteComment);
router.post('/:id/restore', restoreComment);

export default router;
