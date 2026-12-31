import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listAllProducts,
  listProducts,
  updateProduct,
} from '../controllers/products.controller.js';
import { requireAdmin, verifyToken } from '../middlewares/auth.middleware.js';
import { validateObjectId } from '../middlewares/validateObjectId.js';

const router = Router();
const onlyAdmin = [verifyToken, requireAdmin];

// Solo administradores. Va antes de '/:id' para que "all" no se tome como un id
router.get('/all', onlyAdmin, listAllProducts);

// Públicas (solo productos activos)
router.get('/', listProducts);
router.get('/:id', validateObjectId, getProduct);

// Solo administradores
router.post('/', onlyAdmin, createProduct);
router.put('/:id', onlyAdmin, validateObjectId, updateProduct);
router.patch('/:id', onlyAdmin, validateObjectId, updateProduct);
router.delete('/:id', onlyAdmin, validateObjectId, deleteProduct);

export default router;
