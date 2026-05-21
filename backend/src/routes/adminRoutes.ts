import { Router } from 'express';
import { dashboardStats, listOrders, manageMenu } from '../controllers/adminController';
import { authenticate, authorizeAdmin } from '../middleware/authMiddleware';

const router = Router();

router.get('/stats', authenticate, authorizeAdmin, dashboardStats);
router.get('/orders', authenticate, authorizeAdmin, listOrders);
router.get('/menu', authenticate, authorizeAdmin, manageMenu);

export default router;
