import { Test, TestingModule } from '@nestjs/testing';
import { MeetingRoomsSearchService } from './meeting-rooms-search.service';
import { MEETING_ROOMS_SEARCH_REPOSITORY } from './meeting-roooms-search.constants';
import { MeetingRoomsSearchRepository } from './meeting-rooms-search.repository.interface';

describe('MeetingRoomsSearchService', () => {
  let service: MeetingRoomsSearchService;

  const mockMeetingRoomRepository: MeetingRoomsSearchRepository = {
    search: jest.fn().mockResolvedValue({}),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: MEETING_ROOMS_SEARCH_REPOSITORY,
          useValue: mockMeetingRoomRepository,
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
