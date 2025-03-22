import { Inject, Injectable } from '@nestjs/common';
import { Amenity } from './amenity.model';
import { AmenityRepositoryInterface } from './amenity.repository.interface';
import { AMENITY_REPOSITORY } from './amenity.constants';

@Injectable()
export class AmenityService {
  constructor(
    @Inject(AMENITY_REPOSITORY)
    private amenityRepository: AmenityRepositoryInterface,
  ) {}

  async findAll(): Promise<Amenity[]> {
    return this.amenityRepository.getAll();
  }

  async add(newAmenity: Amenity) {
    await this.amenityRepository.save(newAmenity);
    return this.findAll();
  }
}
