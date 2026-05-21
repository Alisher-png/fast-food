import { Router } from 'express';
import { createOrder, getOrder } from '../controllers/orderController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticate, createOrder);
router.get('/:id', authenticate, getOrder);

export default router;
