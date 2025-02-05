import { Test, TestingModule } from '@nestjs/testing';
import { MeetingRoomsSearchService } from './meeting-rooms-search.service';

describe('MeetingRoomsSearchService', () => {
  let service: MeetingRoomsSearchService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MeetingRoomsSearchService],
    }).compile();

    service = module.get<MeetingRoomsSearchService>(MeetingRoomsSearchService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
