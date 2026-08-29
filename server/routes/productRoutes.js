import express from 'express';
import { getProducts, getProductById, seedMenu } from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/seed', seedMenu);

export default router;

