import db from '../models/index.js';
const Collection = db.Collection;

export const createCollection = async (req, res) => {
  const { name } = req.body;
  const userId = req.user.id;

  try {
    const collection = await Collection.create({ name, userId });
    res.status(201).json(collection);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserCollections = async (req, res) => {
  try {
    const collections = await Collection.findAll({ where: { userId: req.user.id } });
    res.status(200).json(collections);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
