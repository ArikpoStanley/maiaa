import { City } from '../city/city.model';
import { CityNeighborhood } from './city-neighborhoods.model';

export interface CityNeighborhoodRepository {
  findOneById(id: string): Promise<CityNeighborhood | null>;
  findOneByCityAndName(
    city: City,
    name: string,
  ): Promise<CityNeighborhood | null>;
  create(cityNeighborhood: CityNeighborhood): Promise<CityNeighborhood>;
  update(cityNeighborhood: CityNeighborhood): Promise<CityNeighborhood>;
  delete(id: string): Promise<void>;
}
