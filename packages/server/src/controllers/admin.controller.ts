import { Request, Response, NextFunction } from 'express';
import { adminService } from '../services/admin.service.js';

type IdParams = { id: string };

export const adminController = {
  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await adminService.getUsers(req.query.search as string | undefined);
      res.json({ users });
    } catch (err) {
      next(err);
    }
  },

  async toggleUser(req: Request<IdParams>, res: Response, next: NextFunction) {
    try {
      const user = await adminService.toggleUser(req.params.id);
      res.json({ user });
    } catch (err) {
      next(err);
    }
  },

  async getWishlists(req: Request, res: Response, next: NextFunction) {
    try {
      const wishlists = await adminService.getWishlists(req.query.search as string | undefined);
      res.json({ wishlists });
    } catch (err) {
      next(err);
    }
  },

  async toggleWishlist(req: Request<IdParams>, res: Response, next: NextFunction) {
    try {
      const wishlist = await adminService.toggleWishlist(req.params.id);
      res.json({ wishlist });
    } catch (err) {
      next(err);
    }
  },

  async deleteWishlist(req: Request<IdParams>, res: Response, next: NextFunction) {
    try {
      await adminService.deleteWishlist(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },

  async cancelReservation(req: Request<{ itemId: string }>, res: Response, next: NextFunction) {
    try {
      await adminService.cancelReservation(req.params.itemId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
