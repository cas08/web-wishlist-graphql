import { reservationRepository } from '../repositories/reservation.repository.js';
import { wishitemRepository } from '../repositories/wishitem.repository.js';
import { wishlistRepository } from '../repositories/wishlist.repository.js';
import { AppError } from '../middleware/error.middleware.js';

export const reservationService = {
  async reserve(
    itemId: string,
    input: { reserver_name: string; note?: string; is_anonymous?: boolean },
    reserverId?: string,
  ) {
    const item = await wishitemRepository.findById(itemId);
    if (!item) throw new AppError(404, 'Item not found');
    if (item.status !== 'free') throw new AppError(409, 'Item is already reserved');

    // Prevent owner from reserving their own items
    if (reserverId) {
      const wishlist = await wishlistRepository.findById(item.wishlist_id);
      if (wishlist && wishlist.user_id === reserverId) {
        throw new AppError(403, 'Cannot reserve your own item');
      }
    }

    const reservation = await reservationRepository.create({
      wish_item_id: itemId,
      reserver_id: reserverId,
      reserver_name: input.reserver_name,
      note: input.note,
      is_anonymous: input.is_anonymous,
    });

    await wishitemRepository.update(itemId, { status: 'reserved' });

    return reservation;
  },

  async cancel(itemId: string, userId: string) {
    const reservation = await reservationRepository.findByItemId(itemId);
    if (!reservation) throw new AppError(404, 'No reservation found');
    if (reservation.reserver_id !== userId) {
      throw new AppError(403, 'Not your reservation');
    }

    await reservationRepository.deleteByItemId(itemId);
    await wishitemRepository.update(itemId, { status: 'free' });
  },

  async adminCancel(itemId: string) {
    const reservation = await reservationRepository.findByItemId(itemId);
    if (!reservation) throw new AppError(404, 'No reservation found');

    await reservationRepository.deleteByItemId(itemId);
    await wishitemRepository.update(itemId, { status: 'free' });
  },
};
