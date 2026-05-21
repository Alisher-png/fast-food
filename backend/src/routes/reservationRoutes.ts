import { Router } from 'express';
import { createReservation, listReservations, updateReservation } from '../controllers/reservationController';
import { authenticate, authorizeAdmin } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticate, createReservation);
router.get('/', authenticate, authorizeAdmin, listReservations);
router.patch('/:id', authenticate, authorizeAdmin, updateReservation);

export default router;
