import { MeetingRoomSearchResultSchema } from '../schemas/meeting-room-search-result';
import { PriceDistribution } from '../schemas/price-distribution';

export const getPriceDistribution = async (): Promise<PriceDistribution[]> => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;

  const response = await fetch(`${URL}/meeting-rooms-search`, {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: ''
  });

  const json = await response.json();

  const parsed = MeetingRoomSearchResultSchema.safeParse(json);

  if (!parsed.success) {
    console.error('Response validation failed', parsed.error);
    return [];
  }

  return parsed.data.priceDistribution;
};
