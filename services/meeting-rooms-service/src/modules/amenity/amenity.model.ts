import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { AmmenityCategory } from './amenity.category.enum';

@Entity()
export class Amenity {
  @PrimaryGeneratedColumn()
  id?: string;

  @Column()
  icon: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  category: AmmenityCategory;
}
