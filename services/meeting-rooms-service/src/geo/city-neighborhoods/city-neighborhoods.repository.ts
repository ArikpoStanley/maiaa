import { Injectable, NotFoundException } from '@nestjs/common';
import { City } from '../city/city.model';
import { CityNeighborhood } from './city-neighborhoods.model';
import { CityNeighborhoodRepository } from './city-neighborhoods.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TyepORMCityNeighborhoodRepository
  implements CityNeighborhoodRepository
{
  constructor(
    @InjectRepository(CityNeighborhood)
    private repository: Repository<CityNeighborhood>,
  ) {}

  findOneById(id: string): Promise<CityNeighborhood | null> {
    return this.repository.findOneBy({ id });
  }

  findOneByCityAndName(
    city: City,
    name: string,
  ): Promise<CityNeighborhood | null> {
    return this.repository.findOne({ where: { name, city } });
  }

  create(cityNeighborhood: CityNeighborhood): Promise<CityNeighborhood> {
    return this.repository.save(cityNeighborhood);
  }
  async update(cityNeighborhood: CityNeighborhood): Promise<CityNeighborhood> {
    const oldCityNeighborhood = await this.findOneById(cityNeighborhood.id);
    if (!oldCityNeighborhood) {
      throw new NotFoundException(
        `[TyepORMCityNeighborhoodRepository] not found with id ${cityNeighborhood.id}`,
      );
    }

    return this.repository.save({
      ...oldCityNeighborhood,
      ...cityNeighborhood,
    });
  }
  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
