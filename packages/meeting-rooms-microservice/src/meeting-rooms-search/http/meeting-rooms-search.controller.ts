import { Body, Controller, Post } from '@nestjs/common';
import { MeetingRoomsSearchService } from '../meeting-rooms-search.service';
import { MeetingRoomsSearchRequestDTO } from './dto/meeting-room-search.request.dto';

@Controller()
export class MeetingRoomsSearchController {
  constructor(private meetingRoomsSearchService: MeetingRoomsSearchService) {}

  @Post()
  async search(@Body() searchInput: MeetingRoomsSearchRequestDTO) {
    return this.meetingRoomsSearchService.search(searchInput);
  }
}
