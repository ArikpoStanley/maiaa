import { Test, TestingModule } from '@nestjs/testing';
import { MeetingRoomsSearchService } from './meeting-rooms-search.service';
import { MEETING_ROOMS_SEARCH_REPOSITORY } from './meeting-roooms-search.constants';
import { MeetingRoomsSearchRepository } from './meeting-rooms-search.repository.interface';
import { ExchangeRateApiInterface } from '../exchange-rates-api/exchange-rates.api.interface';
import { EXCHANGE_RATE_API } from '../exchange-rates-api/exchange-rates.api.constants';
import { ConfigService } from '@nestjs/config';

describe('MeetingRoomsSearchService', () => {
  let service: MeetingRoomsSearchService;

  const mockMeetingRoomRepository: MeetingRoomsSearchRepository = {
    search: jest.fn().mockResolvedValue({}),
  };

  const mockExchangeRateAPI: ExchangeRateApiInterface = {
    convert: jest.fn().mockResolvedValue({}),
  };

  const mockConfigService = {
    getOrThrow: jest.fn().mockReturnValue('DKK'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: MEETING_ROOMS_SEARCH_REPOSITORY,
          useValue: mockMeetingRoomRepository,
        },
        {
          provide: EXCHANGE_RATE_API,
          useValue: mockExchangeRateAPI,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
        MeetingRoomsSearchService,
      ],
    }).compile();

    service = module.get<MeetingRoomsSearchService>(MeetingRoomsSearchService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
