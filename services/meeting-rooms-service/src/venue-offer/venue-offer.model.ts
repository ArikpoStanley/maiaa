import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class VenueOffer {
  @PrimaryGeneratedColumn()
  id?: string;

  @Column()
  name: string;

  //todo: add category
}
