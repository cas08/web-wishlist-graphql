import { Router } from 'express';
import { wishlistController } from '../controllers/wishlist.controller.js';
import { wishitemController } from '../controllers/wishitem.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  CreateWishlistSchema,
  UpdateWishlistSchema,
  CreateWishItemSchema,
  UpdateWishItemSchema,
} from '@resource-center/shared';

const router = Router();

// Wishlists
router.get('/', wishlistController.getAll);
router.get('/my', authMiddleware, wishlistController.getMy);
router.get('/:id', wishlistController.getById);
router.post('/', authMiddleware, validate(CreateWishlistSchema), wishlistController.create);
router.put('/:id', authMiddleware, validate(UpdateWishlistSchema), wishlistController.update);
router.patch('/:id/toggle', authMiddleware, wishlistController.toggle);
router.delete('/:id', authMiddleware, wishlistController.delete);

// Wish Items (nested under wishlists)
router.get('/:id/items', wishitemController.getAll);
router.post(
  '/:id/items',
  authMiddleware,
  validate(CreateWishItemSchema),
  wishitemController.create,
);
router.put(
  '/:id/items/:itemId',
  authMiddleware,
  validate(UpdateWishItemSchema),
  wishitemController.update,
);
router.patch('/:id/items/:itemId/toggle', authMiddleware, wishitemController.toggle);
router.delete('/:id/items/:itemId', authMiddleware, wishitemController.delete);

export const wishlistRoutes = router;
