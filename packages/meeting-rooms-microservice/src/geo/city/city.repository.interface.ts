import { City } from '../city/city.model';

export interface CityRepository {
  findOneById(id: string): Promise<City | null>;
  findOneByNameAndCountryName(
    name: string,
    countryName: string,
  ): Promise<City | null>;
  create(city: City): Promise<City>;
  update(city: City): Promise<City>;
  delete(id: string): Promise<void>;
}
