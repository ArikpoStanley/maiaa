import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { mapSearchParamsToRequestBody } from '@/data/utils/map-search-params-to-request-body';
import { MeetingRoomSearchResult, MeetingRoomSearchResultSchema } from '@/data/schemas/meeting-room-search-result';

export const searchMeetingRooms = async (searchParams: SearchParams): Promise<MeetingRoomSearchResult> => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;

  const body = mapSearchParamsToRequestBody(searchParams);

  const response = await fetch(`${URL}/meeting-rooms-search`, {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify(body)
  });

  const json = await response.json();

  const parsed = MeetingRoomSearchResultSchema.safeParse(json);

  if (!parsed.success) {
    console.error('Response validation failed', parsed.error);
    throw new Error('Response validation failed');
  }

  //TODO: Remove once API is fixed
  parsed.data.meetingRooms.forEach(meetingRoom => {
    const uniqueNumbers: number[] = [];
    while (uniqueNumbers.length < 3) {
      const num = Math.floor(Math.random() * 6) + 1;
      if (!uniqueNumbers.includes(num)) {
        uniqueNumbers.push(num);
      }
    }

    meetingRoom.gallery.images[0].image = `/images/meeting-rooms/meeting-room-${uniqueNumbers[0]}.webp`;
    meetingRoom.gallery.images[1].image = `/images/meeting-rooms/meeting-room-${uniqueNumbers[1]}.webp`;
    meetingRoom.gallery.images[2].image = `/images/meeting-rooms/meeting-room-${uniqueNumbers[2]}.webp`;
  });

  return parsed.data;
};
