import { Request, Response, NextFunction } from 'express';
import { wishlistService } from '../services/wishlist.service.js';

export const wishlistController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { search, occasion } = req.query;
      const wishlists = await wishlistService.getPublic({
        search: search as string | undefined,
        occasion: occasion as string | undefined,
      });
      res.json({ wishlists });
    } catch (err) {
      next(err);
    }
  },

  async getMy(req: Request, res: Response, next: NextFunction) {
    try {
      const wishlists = await wishlistService.getByUser(req.user!.userId);
      res.json({ wishlists });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const wishlist = await wishlistService.getById(req.params.id);
      res.json({ wishlist });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const wishlist = await wishlistService.create(req.user!.userId, req.body);
      res.status(201).json({ wishlist });
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const wishlist = await wishlistService.update(req.params.id, req.user!.userId, req.body);
      res.json({ wishlist });
    } catch (err) {
      next(err);
    }
  },

  async toggle(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const wishlist = await wishlistService.toggle(req.params.id, req.user!.userId);
      res.json({ wishlist });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await wishlistService.delete(req.params.id, req.user!.userId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
