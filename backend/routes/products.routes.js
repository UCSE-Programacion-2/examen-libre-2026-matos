import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from '../controllers/products.controller.js';
import { requireAdmin, verifyToken } from '../middlewares/auth.middleware.js';
import { validateObjectId } from '../middlewares/validateObjectId.js';

const router = Router();
const onlyAdmin = [verifyToken, requireAdmin];

// Públicas
router.get('/', listProducts);
router.get('/:id', validateObjectId, getProduct);

// Solo administradores
router.post('/', onlyAdmin, createProduct);
router.put('/:id', onlyAdmin, validateObjectId, updateProduct);
router.patch('/:id', onlyAdmin, validateObjectId, updateProduct);
router.delete('/:id', onlyAdmin, validateObjectId, deleteProduct);

export default router;
