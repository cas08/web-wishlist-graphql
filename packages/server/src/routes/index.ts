import { Router } from 'express';
import { authRoutes } from './auth.routes.js';
import { wishlistRoutes } from './wishlist.routes.js';
import { reservationRoutes } from './reservation.routes.js';
import { adminRoutes } from './admin.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/wishlists', wishlistRoutes);
router.use('/items', reservationRoutes);
router.use('/admin', adminRoutes);

export const apiRouter = router;
