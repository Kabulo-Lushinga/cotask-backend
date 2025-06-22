import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import {
  addFavorite,
  getFavoritesByCollection,
  getAllFavorites
} from '../../controllers/favoriteController.js';

const router = express.Router();
router.use(authenticate);

router.post('/', addFavorite);
router.get('/', getAllFavorites);
router.get('/collection/:collectionId', getFavoritesByCollection);

export default router;
// src/routes/privateRoutes/favoriteRoutes.js
// src/routes/privateRoutes/favoriteRoutes.js