import express from 'express';
import { authenticate } from '../../middleware/authMiddleware.js';
import { createCollection, getUserCollections } from '../../controllers/collectionController.js';

const router = express.Router();
router.use(authenticate);

router.post('/', createCollection);
router.get('/', getUserCollections);

export default router;
