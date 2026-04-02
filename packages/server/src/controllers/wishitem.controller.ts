import { Request, Response, NextFunction } from 'express';
import { wishitemService } from '../services/wishitem.service.js';

type WishlistParams = { id: string };
type ItemParams = { id: string; itemId: string };

export const wishitemController = {
  async getAll(req: Request<WishlistParams>, res: Response, next: NextFunction) {
    try {
      const items = await wishitemService.getByWishlistId(req.params.id);
      res.json({ items });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request<WishlistParams>, res: Response, next: NextFunction) {
    try {
      const item = await wishitemService.create(req.params.id, req.user!.userId, req.body);
      res.status(201).json({ item });
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request<ItemParams>, res: Response, next: NextFunction) {
    try {
      const item = await wishitemService.update(
        req.params.itemId,
        req.params.id,
        req.user!.userId,
        req.body,
      );
      res.json({ item });
    } catch (err) {
      next(err);
    }
  },

  async toggle(req: Request<ItemParams>, res: Response, next: NextFunction) {
    try {
      const item = await wishitemService.toggle(
        req.params.itemId,
        req.params.id,
        req.user!.userId,
      );
      res.json({ item });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request<ItemParams>, res: Response, next: NextFunction) {
    try {
      await wishitemService.delete(req.params.itemId, req.params.id, req.user!.userId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
