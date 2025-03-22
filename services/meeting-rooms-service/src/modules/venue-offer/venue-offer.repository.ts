import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VenueOffer } from './venue-offer.model';
import {
  SaveVenueOfferInput,
  VenueOfferRepositoryInterface,
} from './venue-offer.repository.interface';

@Injectable()
export class TypeORMVenueOfferRepository
  implements VenueOfferRepositoryInterface
{
  constructor(
    @InjectRepository(VenueOffer)
    private repository: Repository<VenueOffer>,
  ) {}

  save(newVenueOffer: SaveVenueOfferInput): Promise<VenueOffer> {
    return this.repository.save(newVenueOffer);
  }
  getAll(): Promise<VenueOffer[]> {
    return this.repository.find();
  }
}
