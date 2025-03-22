import { CityResponse } from './http/dto/location-search.response.dto';

export interface LocationSearchRepository {
  searchByCityOrNeighborhoodName(
    cityOrNeighborhoodName: string,
  ): Promise<CityResponse[]>;
}
