import { Inject, Injectable } from '@nestjs/common';
import { LocationSearchResponseDTO } from './http/dto/location-search.response.dto';
import { LocationSearchRepository } from './location-search.repository.interface';
import { LOCATION_SEARCH_REPOSITORY } from './location-search.constants';

@Injectable()
export class LocationSearchService {
  constructor(
    @Inject(LOCATION_SEARCH_REPOSITORY)
    private locationSearchRepository: LocationSearchRepository,
  ) {}

  async searchByCityOrNeighborhoodName(
    name: string,
  ): Promise<LocationSearchResponseDTO> {
    const cities =
      await this.locationSearchRepository.searchByCityOrNeighborhoodName(name);
    return {
      cities,
    };
  }
}
