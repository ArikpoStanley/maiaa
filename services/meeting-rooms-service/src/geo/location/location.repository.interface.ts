import { CityNeighborhood } from '../city-neighborhoods/city-neighborhoods.model';
import { City } from '../city/city.model';
import { Location } from './location.model';

export interface FindAllInput {
  filter: {
    city?: City;
    neighborhood?: CityNeighborhood;
  };
  selection: string[];
}

export interface LocationRepository {
  findOneById(id: string): Promise<Location | null>;
  create(meetingRoom: Location): Promise<Location>;
  update(meetingRoom: Location): Promise<Location>;
  delete(id: string): Promise<void>;
  findAll(input: FindAllInput): Promise<Location[]>;
}
