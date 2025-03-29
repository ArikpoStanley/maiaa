import { z } from 'zod';
import { MeetingRoomSchema } from '@/data/schemas/meeting-room';
import { PriceDistributionSchema } from '@/data/schemas/price-distribution';
import { PriceRangeSchema } from './price-range';

export const MeetingRoomSearchResultSchema = z.object({
  meetingRooms: z.array(MeetingRoomSchema),
  pagination: z.object({
    pageNumber: z.number(),
    pageSize: z.number(),
    hasNext: z.boolean()
  }),
  priceDistribution: z.array(PriceDistributionSchema),
  priceRange: PriceRangeSchema,
  totalCount: z.number()
});

export type MeetingRoomSearchResult = z.infer<typeof MeetingRoomSearchResultSchema>;
