import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { mapSearchParamsToRequestBody } from '@/data/utils/map-search-params-to-request-body';
import { MeetingRoomSearchResult, MeetingRoomSearchResultSchema } from '@/data/schemas/meeting-room-search-result';

export const searchMeetingRooms = async (searchParams: SearchParams): Promise<MeetingRoomSearchResult> => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;

  const body = mapSearchParamsToRequestBody(searchParams);

  console.log('body', body);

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
    return {
      meetingRooms: [],
      pagination: { pageNumber: 1, pageSize: 10, hasNext: false },
      priceRange: { min: 0, max: 0 },
      totalCount: 0,
      priceDistribution: []
    };
  }

  return parsed.data;
};
