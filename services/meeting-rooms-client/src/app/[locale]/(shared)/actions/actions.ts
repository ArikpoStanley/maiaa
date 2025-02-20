'use server';

import { getAvailableLocations } from '@/data/apis/get-available-locations';
import { AvailableLocationsResultType } from '@/data/schemas/available-locations-result';

export const fetchLocations = async (query: string): Promise<AvailableLocationsResultType> => {
  return await getAvailableLocations(query);
};
