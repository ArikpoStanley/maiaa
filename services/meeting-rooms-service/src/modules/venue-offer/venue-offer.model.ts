import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { VenueOfferCategory } from './venue-offer-category.enum';

@Entity()
export class VenueOffer {
  @PrimaryGeneratedColumn()
  id?: string;

  @Column()
  name: string;

  @Column()
  category: VenueOfferCategory;
}
