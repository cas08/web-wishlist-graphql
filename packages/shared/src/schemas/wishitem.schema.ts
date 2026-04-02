import { z } from 'zod';

export const CreateWishItemSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().max(1000).optional(),
  url: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  image_url: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  price: z.number().positive().optional(),
  currency: z.string().default('USD'),
  category: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
});

export const UpdateWishItemSchema = CreateWishItemSchema.partial();

export type CreateWishItemInput = z.infer<typeof CreateWishItemSchema>;
export type UpdateWishItemInput = z.infer<typeof UpdateWishItemSchema>;
