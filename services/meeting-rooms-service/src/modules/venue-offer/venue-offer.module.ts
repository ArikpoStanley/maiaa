import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VenueOffer } from './venue-offer.model';
import { VenueOfferService } from './venue-offer.service';
import { TypeORMVenueOfferRepository } from './venue-offer.repository';

@Module({
  imports: [TypeOrmModule.forFeature([VenueOffer])],
  providers: [VenueOfferService, TypeORMVenueOfferRepository],
  exports: [VenueOfferService],
})
export class VenueOfferModule {}
