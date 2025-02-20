import {
  AvailableLocationsResultSchema,
  AvailableLocationsResultType
} from '@/data/schemas/available-locations-result';

export const getAvailableLocations = async (query: string): Promise<AvailableLocationsResultType> => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;

  const response = await fetch(`${URL}/locations?search=${query}`);

  const json = await response.json();

  const parsed = AvailableLocationsResultSchema.safeParse(json);

  if (!parsed.success) {
    console.error('Response validation failed', parsed.error);
    throw new Error('Response validation failed');
  }

  return parsed.data;
};
