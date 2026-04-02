import { wishlistRepository } from '../repositories/wishlist.repository.js';
import { AppError } from '../middleware/error.middleware.js';
import type { CreateWishlistInput, UpdateWishlistInput } from '@resource-center/shared';

export const wishlistService = {
  async getPublic(filters: { search?: string; occasion?: string }) {
    return wishlistRepository.findAll({ ...filters, isPublic: true });
  },

  async getByUser(userId: string) {
    return wishlistRepository.findByUserId(userId);
  },

  async getById(id: string) {
    const wishlist = await wishlistRepository.findById(id);
    if (!wishlist) throw new AppError(404, 'Wishlist not found');
    return wishlist;
  },

  async create(userId: string, input: CreateWishlistInput) {
    return wishlistRepository.create({
      user_id: userId,
      title: input.title,
      description: input.description,
      occasion: input.occasion,
      is_public: input.is_public,
      event_date: input.event_date,
    });
  },

  async update(id: string, userId: string, input: UpdateWishlistInput) {
    const wishlist = await wishlistRepository.findById(id);
    if (!wishlist) throw new AppError(404, 'Wishlist not found');
    if (wishlist.user_id !== userId) throw new AppError(403, 'Not the owner');

    return wishlistRepository.update(id, input);
  },

  async toggle(id: string, userId: string) {
    const wishlist = await wishlistRepository.findById(id);
    if (!wishlist) throw new AppError(404, 'Wishlist not found');
    if (wishlist.user_id !== userId) throw new AppError(403, 'Not the owner');

    return wishlistRepository.update(id, { is_active: !wishlist.is_active });
  },

  async delete(id: string, userId: string) {
    const wishlist = await wishlistRepository.findById(id);
    if (!wishlist) throw new AppError(404, 'Wishlist not found');
    if (wishlist.user_id !== userId) throw new AppError(403, 'Not the owner');

    await wishlistRepository.delete(id);
  },
};
