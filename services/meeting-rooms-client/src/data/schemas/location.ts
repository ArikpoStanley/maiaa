import { z } from 'zod';

export const LocationSchema = z.object({
  city: z.string(),
  country: z.string(),
  neighborhood: z.string().optional()
});
export type LocationType = z.infer<typeof LocationSchema>;
