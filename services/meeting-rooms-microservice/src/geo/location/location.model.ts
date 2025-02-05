import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { CityNeighborhood } from '../city-neighborhoods/city-neighborhoods.model';
import { City } from '../city/city.model';

@Entity()
export class Location {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => City, (city) => city.id)
  city!: City;

  @Column()
  postalCode!: number;

  @Column('real')
  lon!: number;

  @Column('real')
  lat!: number;

  @ManyToOne(() => CityNeighborhood, (neighborhood) => neighborhood.id)
  neighborhood!: CityNeighborhood;
}
