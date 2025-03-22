import { Inject, Injectable } from '@nestjs/common';
import { TypeORMVenueOfferRepository } from './venue-offer.repository';
import { SaveVenueOfferInput } from './venue-offer.repository.interface';
import { VenueOffer } from './venue-offer.model';

@Injectable()
export class VenueOfferService {
  constructor(@Inject() private repo: TypeORMVenueOfferRepository) {}

  add(newVenueOffer: SaveVenueOfferInput): Promise<VenueOffer> {
    return this.repo.save(newVenueOffer);
  }

  getAll(): Promise<VenueOffer[]> {
    return this.repo.getAll();
  }
}
