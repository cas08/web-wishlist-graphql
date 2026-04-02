import { userRepository } from '../repositories/user.repository.js';
import { wishlistRepository } from '../repositories/wishlist.repository.js';
import { reservationService } from './reservation.service.js';
import { AppError } from '../middleware/error.middleware.js';

export const adminService = {
  async getUsers(search?: string) {
    return userRepository.findAll(search);
  },

  async toggleUser(id: string) {
    const user = await userRepository.findById(id);
    if (!user) throw new AppError(404, 'User not found');
    return userRepository.toggleActive(id, !user.is_active);
  },

  async getWishlists(search?: string) {
    return wishlistRepository.findAllAdmin(search);
  },

  async toggleWishlist(id: string) {
    const wishlist = await wishlistRepository.findById(id);
    if (!wishlist) throw new AppError(404, 'Wishlist not found');
    return wishlistRepository.update(id, { is_active: !wishlist.is_active });
  },

  async deleteWishlist(id: string) {
    const wishlist = await wishlistRepository.findById(id);
    if (!wishlist) throw new AppError(404, 'Wishlist not found');
    await wishlistRepository.delete(id);
  },

  async cancelReservation(itemId: string) {
    return reservationService.adminCancel(itemId);
  },
};
