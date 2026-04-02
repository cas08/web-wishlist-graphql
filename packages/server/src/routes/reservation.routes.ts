import { Router } from 'express';
import { reservationController } from '../controllers/reservation.controller.js';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { CreateReservationSchema } from '@resource-center/shared';

const router = Router();

router.post(
  '/:itemId/reserve',
  optionalAuthMiddleware,
  validate(CreateReservationSchema),
  reservationController.reserve,
);
router.delete('/:itemId/reserve', authMiddleware, reservationController.cancel);

export const reservationRoutes = router;
