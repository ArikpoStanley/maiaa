import { z } from 'zod';

export const PriceDistributionSchema = z.object({
  meeting_room_count: z.number(),
  price_bucket: z.string()
});

export type PriceDistribution = z.infer<typeof PriceDistributionSchema>;
