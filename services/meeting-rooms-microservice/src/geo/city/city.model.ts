import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { CityNeighborhood } from '../city-neighborhoods/city-neighborhoods.model';

@Entity()
export class City {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name!: string;

  @Column()
  country!: string;

  @OneToMany(() => CityNeighborhood, (neighborhood) => neighborhood.city)
  neighborhoods: CityNeighborhood[];
}
