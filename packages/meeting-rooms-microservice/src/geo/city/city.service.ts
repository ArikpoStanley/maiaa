import { Inject, Injectable } from '@nestjs/common';
import { City } from './city.model';
import { CityRepository } from './city.repository.interface';
import { CITY_REPOSITORY } from './city.constants';

@Injectable()
export class CityService {
  constructor(
    @Inject(CITY_REPOSITORY)
    private repository: CityRepository,
  ) {}

  async findOneByNameAndCountryName(
    name: string,
    countryName: string,
  ): Promise<City | null> {
    return this.repository.findOneByNameAndCountryName(name, countryName);
  }
}
