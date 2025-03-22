import { Injectable } from '@nestjs/common';
import { Location } from './location.model';
import {
  FindAllInput,
  LocationRepository,
} from './location.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TypeORMLocationRepository implements LocationRepository {
  constructor(
    @InjectRepository(Location)
    private locationRepository: Repository<Location>,
  ) {}

  findOneById(id: string): Promise<Location | null> {
    return this.locationRepository.findOneBy({ id });
  }
  async create(newLocation: Location): Promise<Location> {
    return this.locationRepository.save(newLocation);
  }

  async update(updateLocation: Location): Promise<Location> {
    return this.locationRepository.save(updateLocation);
  }

  async delete(id: string): Promise<void> {
    await this.locationRepository.delete(id);
  }

  async findAll(input: FindAllInput): Promise<Location[]> {
    const qb = this.locationRepository.createQueryBuilder();

    if (input.selection) {
      qb.select(input.selection.join(', '));
    }

    if (input.filter.city) {
      qb.where({ city: input.filter.city });
    }

    if (input.filter.neighborhood) {
      qb.where({ neighborhood: input.filter.neighborhood });
    }

    return qb.execute();
  }
}
