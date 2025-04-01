import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { mapSearchParamsToRequestBody } from '@/data/utils/map-search-params-to-request-body';
import { MeetingRoomSearchResult, MeetingRoomSearchResultSchema } from '@/data/schemas/meeting-room-search-result';

export const searchMeetingRooms = async (searchParams: SearchParams): Promise<MeetingRoomSearchResult> => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;
  const emptyResult: MeetingRoomSearchResult = {
    meetingRooms: [],
    pagination: { pageNumber: 1, pageSize: 10, hasNext: false },
    priceRange: { min: 0, max: 0 },
    totalCount: 0,
    priceDistribution: []
  };

  try {
    const body = mapSearchParamsToRequestBody(searchParams);

    console.log('body', body);

    const response = await fetch(`${URL}/meeting-rooms-search`, {
      headers: {
        'Content-Type': 'application/json'
      },
      method: 'POST',
      body: JSON.stringify(body)
    });

    // Check if the response is OK before proceeding
    if (!response.ok) {
      console.error(`API error: ${response.status} ${response.statusText}`);
      return emptyResult;
    }

    // Try to parse JSON
    let json;
    try {
      json = await response.json();
    } catch (err) {
      console.error('Failed to parse JSON response:', err);
      return emptyResult;
    }

    // Validate the parsed response
    const parsed = MeetingRoomSearchResultSchema.safeParse(json);

    if (!parsed.success) {
      console.log('Received invalid data:', json);
      console.error('Response validation failed', parsed.error);
      return emptyResult;
    }

    return parsed.data;
  } catch (error) {
    console.error('Error in searchMeetingRooms:', error);
    return emptyResult;
  }
};
