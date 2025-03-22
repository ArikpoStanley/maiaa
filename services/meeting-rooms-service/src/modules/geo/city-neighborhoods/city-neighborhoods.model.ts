import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { City } from '../city/city.model';

@Entity()
export class CityNeighborhood {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name!: string;

  @ManyToOne(() => City, (city) => city.neighborhoods)
  city!: City;
}
