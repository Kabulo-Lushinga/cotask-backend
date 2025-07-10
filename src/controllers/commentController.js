import db from '../models/index.js';

const Comment = db.Comment;

// ✅ GET all comments (you may want to limit to admin only)
export const getAllComments = async (_req, res) => {
  try {
    const comments = await Comment.findAll({
      include: [{ model: db.User, attributes: ['id', 'email'] }],
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET comment by ID
export const getCommentById = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    res.status(200).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ POST create comment (use authenticated user)
export const createComment = async (req, res) => {
  try {
    const { taskId, content } = req.body;
    const newComment = await Comment.create({
      taskId,
      userId: req.user.id,
      content
    });
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ PUT update comment
export const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    // Only allow comment owner to update
    if (comment.userId !== req.user.id)
      return res.status(403).json({ message: 'Unauthorized to update this comment' });

    const { content } = req.body;
    comment.content = content || comment.content;
    await comment.save();
    res.status(200).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ DELETE comment (soft-delete with paranoid)
export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    // Only allow comment owner to delete
    if (comment.userId !== req.user.id)
      return res.status(403).json({ message: 'Unauthorized to delete this comment' });

    await comment.destroy();
    res.status(200).json({ message: 'Comment deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ POST restore comment (soft-delete with paranoid)
export const restoreComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id, { paranoid: false });
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    // Only allow comment owner to restore
    if (comment.userId !== req.user.id)
      return res.status(403).json({ message: 'Unauthorized to restore this comment' });

    await comment.restore();
    res.status(200).json({ message: 'Comment restored successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};