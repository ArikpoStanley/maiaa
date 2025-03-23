import { z } from 'zod';

export const LocationSchema = z.object({
  city: z.string().optional(),
  country: z.string().optional(),
  neighborhood: z.string().optional()
});
export type LocationType = z.infer<typeof LocationSchema>;
