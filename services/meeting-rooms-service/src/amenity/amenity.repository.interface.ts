import { Amenity } from './amenity.model';

export interface SaveAmenityInput {
  icon: string;
  name: string;
  description: string;
}

export interface AmenityRepositoryInterface {
  save(newAmenity: SaveAmenityInput): Promise<Amenity>;
  getAll(): Promise<Amenity[]>;
}
