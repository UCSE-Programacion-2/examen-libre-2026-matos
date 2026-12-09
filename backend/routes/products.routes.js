import { Router } from 'express';
import { getProduct, listProducts } from '../controllers/products.controller.js';
import { validateObjectId } from '../middlewares/validateObjectId.js';

const router = Router();

router.get('/', listProducts);
router.get('/:id', validateObjectId, getProduct);

export default router;
