import { z } from 'zod';

export const CreateWishlistSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  description: z.string().max(500).optional(),
  occasion: z.string().max(100).optional(),
  is_public: z.boolean().default(true),
  event_date: z.string().optional(),
});

export const UpdateWishlistSchema = CreateWishlistSchema.partial();

export type CreateWishlistInput = z.infer<typeof CreateWishlistSchema>;
export type UpdateWishlistInput = z.infer<typeof UpdateWishlistSchema>;
