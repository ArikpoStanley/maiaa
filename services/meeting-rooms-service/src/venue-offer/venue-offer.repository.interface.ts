import { VenueOffer } from './venue-offer.model';

export interface SaveVenueOfferInput {
  name: string;
}

export interface VenueOfferRepositoryInterface {
  save(newVenueOffer: SaveVenueOfferInput): Promise<VenueOffer>;
  getAll(): Promise<VenueOffer[]>;
}
