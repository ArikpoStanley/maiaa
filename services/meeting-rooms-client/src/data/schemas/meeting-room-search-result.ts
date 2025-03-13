import { z } from 'zod';
import { MeetingRoomSchema } from '@/data/schemas/meeting-room';

export const MeetingRoomSearchResultSchema = z.object({
  meetingRooms: z.array(MeetingRoomSchema),
  pagination: z.object({
    pageNumber: z.number(),
    pageSize: z.number(),
    hasNext: z.boolean()
  }),
  priceRange: z.object({
    min: z.number(),
    max: z.number()
  }),
  totalCount: z.number()
});

export type MeetingRoomSearchResult = z.infer<typeof MeetingRoomSearchResultSchema>;
