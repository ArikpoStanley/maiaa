import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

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

  //todo: add category
}
