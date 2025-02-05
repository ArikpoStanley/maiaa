import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { LOCATION_REPOSITORY } from './location.constants';
import { LocationRepository } from './location.repository.interface';
import { Location } from './location.model';
import { CityNeighborhoodService } from '../city-neighborhoods/city-neighborhoods.service';
import { CityService } from '../city/city.service';

export interface CreateLocation {
  city: string;
  country: string;
  postalCode: number;
  lon: number;
  lat: number;
  neighborhood: string;
}

export interface SearchByCityAndNeighborhood {
  city?: string;
  country?: string;
  neighborhood?: string;
}

@Injectable()
export class LocationService {
  constructor(
    @Inject(LOCATION_REPOSITORY) private locationRepository: LocationRepository,
    private cityService: CityService,
    private neighborhoodService: CityNeighborhoodService,
  ) {}

  async findOneById(id: string) {
    return this.locationRepository.findOneById(id);
  }

  async findManyByCityAndNeighborhood(input: SearchByCityAndNeighborhood) {
    let retVal: Location[] | undefined = undefined;

    if (input.city && input.country) {
      const city = await this.cityService.findOneByNameAndCountryName(
        input.city,
        input.country,
      );
      if (city && input.neighborhood) {
        const neighborhood = await this.neighborhoodService.findByCityAndName(
          city,
          input.neighborhood,
        );
        retVal = await this.locationRepository.findAll({
          filter: { neighborhood: neighborhood ?? undefined },
          selection: ['id'],
        });
      } else {
        retVal = await this.locationRepository.findAll({
          filter: { city: city ?? undefined },
          selection: ['id'],
        });
      }
    }
    return retVal;
  }

  async create(payload: CreateLocation): Promise<Location> {
    const city = await this.cityService.findOneByNameAndCountryName(
      payload.city,
      payload.country,
    );

    if (!city) {
      throw new NotFoundException(
        `[locationService] - not found city ${payload.city} in country ${payload.country}`,
      );
    }

    const neighborhood = await this.neighborhoodService.findByCityAndName(
      city,
      payload.neighborhood,
    );

    if (!neighborhood) {
      throw new NotFoundException(
        `[locationService] - not found neighborhood ${payload.neighborhood} in city ${city.name}`,
      );
    }

    const newLocation: Location = {
      id: undefined as unknown as string,
      city,
      postalCode: payload.postalCode,
      lon: payload.lon,
      lat: payload.lat,
      neighborhood,
    };
    return this.locationRepository.create(newLocation);
  }
}
