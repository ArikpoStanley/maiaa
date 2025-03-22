import { Injectable } from '@nestjs/common';
import { LocationSearchRepository } from './location-search.repository.interface';
import { CityResponse } from './http/dto/location-search.response.dto';
import { DataSource } from 'typeorm';
import { City } from '../city/city.model';
import { CityNeighborhood } from '../city-neighborhoods/city-neighborhoods.model';

@Injectable()
export class TypeORMLocationSearchRepository
  implements LocationSearchRepository
{
  constructor(private dataSource: DataSource) {}
  async searchByCityOrNeighborhoodName(
    cityOrNeighborhoodName: string,
  ): Promise<CityResponse[]> {
    const [cityMatchQuery, cityParams] = this.dataSource
      .createQueryBuilder(City, 'c')
      .select(
        `json_build_object('city', c.name, 'country', c.country) AS result`,
      )
      .where('c.name ILIKE :namePattern', {
        namePattern: `%${cityOrNeighborhoodName}%`,
      })
      .getQueryAndParameters();

    const [neighborhoodMatchQuery, _neighborhoodParams] = this.dataSource
      .createQueryBuilder(City, 'c')
      .innerJoinAndSelect(CityNeighborhood, 'cn', 'c.id = cn.cityId')
      .select(
        `json_build_object('city', c.name, 'country', c.country, 'neighborhoods', json_agg(json_build_object('name', cn.name))) AS result`,
      )
      .where('cn.name ILIKE :neighborhoodPattern', {
        neighborhoodPattern: `%${cityOrNeighborhoodName}%`,
      })
      .groupBy('c.id, c.name, c.country')
      .getQueryAndParameters();

    const query = `
        WITH city_match AS (${cityMatchQuery}),
        neighborhood_match AS (${neighborhoodMatchQuery})
        SELECT "result" 
        FROM city_match
        UNION ALL
        SELECT "result" 
        FROM neighborhood_match;
    `;

    const runner = this.dataSource.createQueryRunner();
    try {
      await runner.connect();
      const records: any[] = await runner.query(query, cityParams);
      return records;
    } catch (error) {
      console.log(error);
      throw error;
    } finally {
      runner.release();
    }
  }
}
