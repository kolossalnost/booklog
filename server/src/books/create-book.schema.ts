import { z } from 'zod';

export const createBookSchema = z.object({
  title: z.string().trim().min(1).max(160),
  author: z.string().trim().min(1).max(120),
});

export type CreateBookInput = z.infer<typeof createBookSchema>;
