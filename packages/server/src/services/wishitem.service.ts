import { wishitemRepository } from '../repositories/wishitem.repository.js';
import { wishlistRepository } from '../repositories/wishlist.repository.js';
import { AppError } from '../middleware/error.middleware.js';
import type { CreateWishItemInput, UpdateWishItemInput } from '@resource-center/shared';

async function assertOwner(wishlistId: string, userId: string) {
  const wishlist = await wishlistRepository.findById(wishlistId);
  if (!wishlist) throw new AppError(404, 'Wishlist not found');
  if (wishlist.user_id !== userId) throw new AppError(403, 'Not the owner');
  return wishlist;
}

export const wishitemService = {
  async getByWishlistId(wishlistId: string) {
    return wishitemRepository.findByWishlistId(wishlistId);
  },

  async create(wishlistId: string, userId: string, input: CreateWishItemInput) {
    await assertOwner(wishlistId, userId);
    return wishitemRepository.create({
      wishlist_id: wishlistId,
      ...input,
    });
  },

  async update(itemId: string, wishlistId: string, userId: string, input: UpdateWishItemInput) {
    await assertOwner(wishlistId, userId);
    const item = await wishitemRepository.findById(itemId);
    if (!item || item.wishlist_id !== wishlistId) throw new AppError(404, 'Item not found');

    return wishitemRepository.update(itemId, input);
  },

  async toggle(itemId: string, wishlistId: string, userId: string) {
    await assertOwner(wishlistId, userId);
    const item = await wishitemRepository.findById(itemId);
    if (!item || item.wishlist_id !== wishlistId) throw new AppError(404, 'Item not found');

    return wishitemRepository.update(itemId, { is_active: !item.is_active });
  },

  async delete(itemId: string, wishlistId: string, userId: string) {
    await assertOwner(wishlistId, userId);
    const item = await wishitemRepository.findById(itemId);
    if (!item || item.wishlist_id !== wishlistId) throw new AppError(404, 'Item not found');

    await wishitemRepository.delete(itemId);
  },
};
