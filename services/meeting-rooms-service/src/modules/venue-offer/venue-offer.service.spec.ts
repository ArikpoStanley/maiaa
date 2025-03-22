import { Test, TestingModule } from '@nestjs/testing';
import { VenueOfferService } from './venue-offer.service';
import { TypeORMVenueOfferRepository } from './venue-offer.repository';

describe('VenueOfferService', () => {
  let service: VenueOfferService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: TypeORMVenueOfferRepository, useValue: {} },
        VenueOfferService,
      ],
    }).compile();

    service = module.get<VenueOfferService>(VenueOfferService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
