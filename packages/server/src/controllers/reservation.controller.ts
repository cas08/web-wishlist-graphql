import { Request, Response, NextFunction } from 'express';
import { reservationService } from '../services/reservation.service.js';

type ItemParams = { itemId: string };

export const reservationController = {
  async reserve(req: Request<ItemParams>, res: Response, next: NextFunction) {
    try {
      const reservation = await reservationService.reserve(
        req.params.itemId,
        req.body,
        req.user?.userId,
      );
      res.status(201).json({ reservation });
    } catch (err) {
      next(err);
    }
  },

  async cancel(req: Request<ItemParams>, res: Response, next: NextFunction) {
    try {
      await reservationService.cancel(req.params.itemId, req.user!.userId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
