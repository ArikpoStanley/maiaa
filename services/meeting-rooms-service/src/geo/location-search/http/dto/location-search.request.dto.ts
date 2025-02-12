import { z } from 'zod';

export const LocationSearchSchema = z.object({
  search: z.string().trim().min(2).max(100),
});
