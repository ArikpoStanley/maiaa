import { z } from 'zod';

export const MeetingRoomResponse = z.object({
  id: z.number(),
  name: z.string(),
});

export type MeetingRoomResponse = z.infer<typeof MeetingRoomResponse>;
