import { Injectable } from '@nestjs/common';
import { Amenity } from './amenity.model';

@Injectable()
export class AmenityService {
  private amenities: Amenity[] = [];

  async findAll(): Promise<Amenity[]> {
    return Promise.resolve(this.amenities);
  }

  async add(newAmenity: Amenity) {
    this.amenities.push(newAmenity);
    return Promise.resolve(this.amenities);
  }
}
