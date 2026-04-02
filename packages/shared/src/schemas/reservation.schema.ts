import { z } from 'zod';

export const CreateReservationSchema = z.object({
  reserver_name: z.string().min(1, 'Name is required').max(100),
  note: z.string().max(500).optional(),
  is_anonymous: z.boolean().default(false),
});

export type CreateReservationInput = z.infer<typeof CreateReservationSchema>;
