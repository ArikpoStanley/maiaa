import { Injectable } from '@nestjs/common';
import { Amenity } from './amenity.model';
import {
  AmenityRepositoryInterface,
  SaveAmenityInput,
} from './amenity.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TypeORMAmenityRepository implements AmenityRepositoryInterface {
  constructor(
    @InjectRepository(Amenity)
    private repository: Repository<Amenity>,
  ) {}

  save(newAmenity: SaveAmenityInput): Promise<Amenity> {
    return this.repository.save(newAmenity);
  }
  getAll(): Promise<Amenity[]> {
    return this.repository.find();
  }
}
