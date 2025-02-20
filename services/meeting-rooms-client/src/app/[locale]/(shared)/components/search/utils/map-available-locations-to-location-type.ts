import { AvailableLocationsResultType } from '@/data/schemas/available-locations-result';
import { LocationType } from '@/data/schemas/location';

export const mapAvailableLocationsToLocationType = (
  availableLocations: AvailableLocationsResultType
): { availableCities: LocationType[]; availableNeighborhoods: LocationType[] } => {
  const availableCities: LocationType[] = availableLocations.cities
    .filter(city => !city.result.neighborhoods || city.result.neighborhoods.length === 0)
    .map(city => ({
      city: city.result.city,
      country: city.result.country
    }));

  const availableNeighborhoods: LocationType[] = availableLocations.cities
    .filter(city => city.result.neighborhoods && city.result.neighborhoods.length > 0)
    .flatMap(city =>
      city.result.neighborhoods!.map(neighborhood => ({
        city: city.result.city,
        country: city.result.country,
        neighborhood: neighborhood.name
      }))
    );

  return { availableCities, availableNeighborhoods };
};
