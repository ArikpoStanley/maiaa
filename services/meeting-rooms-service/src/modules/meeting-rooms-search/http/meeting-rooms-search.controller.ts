import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { MeetingRoomsSearchService } from '../meeting-rooms-search.service';
import {
  MeetingRoomsSearchRequestDTO,
  MeetingRoomsSearchRequestDTOSchema,
} from './dto/meeting-room-search.request.dto';
import { ZodValidationPipe } from '../../../pipes/zod-validation.pipe';
import { Public } from '../../../auth/public.decorator';

@Controller()
export class MeetingRoomsSearchController {
  constructor(private meetingRoomsSearchService: MeetingRoomsSearchService) {}

  @Post('/api/v1/meeting-rooms-search') //TODO: add global path insead of this
  @UsePipes(
    new ZodValidationPipe<MeetingRoomsSearchRequestDTO>(
      MeetingRoomsSearchRequestDTOSchema,
    ),
  )
  @Public()
  async search(@Body() searchInput: MeetingRoomsSearchRequestDTO) {
    return this.meetingRoomsSearchService.search(searchInput);
  }
}
