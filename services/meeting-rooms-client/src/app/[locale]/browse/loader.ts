import { SearchParams } from '@/app/[locale]/browse/types/search-params';

export const searchMeetingRooms = async (searchParams: SearchParams) => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;

  const body = {
    location: {
      city: searchParams.city,
      country: 'Denmark'
    }
  };

  const response = await fetch(`${URL}/meeting-rooms-search`, {
    headers: {
      'Content-Type': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify(body)
  });

  return await response.json();
};
