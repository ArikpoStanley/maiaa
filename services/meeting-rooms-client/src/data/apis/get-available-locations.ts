import {
  AvailableLocationsResultSchema,
  AvailableLocationsResultType
} from '@/data/schemas/available-locations-result';

export const getAvailableLocations = async (query: string): Promise<AvailableLocationsResultType> => {
  const URL = process.env.MEETING_ROOMS_BASE_URL;

  const response = await fetch(`${URL}/locations?search=${encodeURIComponent(query)}`);

  const json = await response.json();

  const parsed = AvailableLocationsResultSchema.safeParse(json);

  if (!parsed.success) {
    // TODO: Replace with standardized error handler (e.g., Log.error) and user notification
    // Log.error('Response validation failed', parsed.error);
    return { locations: [] } as unknown as AvailableLocationsResultType;
  }

  return parsed.data;
};
