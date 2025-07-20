import db from '../models/index.js';
const Favorite = db.Favorite;
const Task = db.Task;

export const addFavorite = async (req, res) => {
  const { taskId, collectionId } = req.body;
  const userId = req.user.id;

  try {
    const [favorite, created] = await Favorite.findOrCreate({
      where: { userId, taskId },
      defaults: { collectionId },
    });

    if (!created) {
      return res.status(400).json({ message: 'Already favorited' });
    }

    res.status(201).json({ message: 'Task favorited' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getFavoritesByCollection = async (req, res) => {
  const userId = req.user.id;
  const { collectionId } = req.params;

  try {
    const favorites = await Favorite.findAll({
      where: { userId, collectionId },
      include: [{ model: Task }],
    });

    res.status(200).json(favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllFavorites = async (req, res) => {
  const userId = req.user.id;

  try {
    const favorites = await Favorite.findAll({
      where: { userId },
      include: [{ model: Task }],
    });

    res.status(200).json(favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeFavorite = async (req, res) => {
  const { taskId } = req.params;
  const userId = req.user.id;

  try {
    const favorite = await Favorite.findOne({ where: { userId, taskId } });

    if (!favorite) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    await favorite.destroy();
    res.status(200).json({ message: 'Favorite removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};