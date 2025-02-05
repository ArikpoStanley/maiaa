import { LocationType } from '@/types/location.type';

export const getWhereValue = (searchLocationInput: string, location?: LocationType) => {
  if (searchLocationInput.length) {
    return searchLocationInput;
  }

  if (location) {
    return location.neighbourhood ? `${location.neighbourhood}, ${location.city}` : location.city;
  }

  return '';
};
