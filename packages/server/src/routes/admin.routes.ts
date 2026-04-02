import { Router } from 'express';
import { adminController } from '../controllers/admin.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { adminMiddleware } from '../middleware/admin.middleware.js';

const router = Router();

router.use(authMiddleware, adminMiddleware);

router.get('/users', adminController.getUsers);
router.patch('/users/:id/toggle', adminController.toggleUser);
router.get('/wishlists', adminController.getWishlists);
router.patch('/wishlists/:id/toggle', adminController.toggleWishlist);
router.delete('/wishlists/:id', adminController.deleteWishlist);
router.delete('/items/:itemId/reserve', adminController.cancelReservation);

export const adminRoutes = router;
