import { Inject, Injectable } from '@nestjs/common';
import { CityNeighborhood } from './city-neighborhoods.model';
import { City } from '../city/city.model';
import { CityNeighborhoodRepository } from './city-neighborhoods.repository.interface';
import { CITY_NEIGHBORHOOD_REPOSITORY } from './city-neighborhoods.constants';

@Injectable()
export class CityNeighborhoodService {
  constructor(
    @Inject(CITY_NEIGHBORHOOD_REPOSITORY)
    private repository: CityNeighborhoodRepository,
  ) {}

  async findByCityAndName(
    city: City,
    name: string,
  ): Promise<CityNeighborhood | null> {
    return this.repository.findOneByCityAndName(city, name);
  }
}
