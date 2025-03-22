import { Repository } from 'typeorm';
import { City } from './city.model';
import { CityRepository } from './city.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class TypeORMCityRepository implements CityRepository {
  constructor(
    @InjectRepository(City)
    private repository: Repository<City>,
  ) {}

  findOneById(id: string): Promise<City | null> {
    return this.repository.findOneBy({ id });
  }
  findOneByNameAndCountryName(
    name: string,
    countryName: string,
  ): Promise<City | null> {
    return this.repository.findOne({ where: { name, country: countryName } });
  }
  create(city: City): Promise<City> {
    return this.repository.save(city);
  }
  async update(city: City): Promise<City> {
    const oldCity = await this.findOneById(city.id);
    if (!oldCity) {
      throw new NotFoundException(
        `[TypeORMCityRepository] not found city with id ${city.id}`,
      );
    }

    const cityToSave = {
      ...oldCity,
      ...city,
    };

    return this.repository.save(cityToSave);
  }
  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
