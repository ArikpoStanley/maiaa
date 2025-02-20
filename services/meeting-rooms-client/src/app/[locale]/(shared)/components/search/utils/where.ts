import { LocationType } from '@/data/schemas/location';

export const getWhereValue = (searchLocationInput: string, location?: LocationType) => {
  if (searchLocationInput.length) {
    return searchLocationInput;
  }

  if (location) {
    return location.neighborhood ? `${location.neighborhood}, ${location.city}` : location.city;
  }

  return '';
};
