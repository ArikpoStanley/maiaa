import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UsePipes,
} from '@nestjs/common';
import { MeetingRoomsService } from '../meeting-rooms.service';
import { ZodValidationPipe } from '../../../pipes/zod-validation.pipe';
import {
  CreateMeetingRoomDTO,
  CreateMeetingRoomDTOSchema,
} from './dto/create-meeting-room.dto';
import {
  UpdateMeetingRoomDTO,
  UpdateMeetingRoomDTOSchema,
} from './dto/update-meeting-room.dto';
import { Public } from '../../../auth/public.decorator';

@Controller('/api/v1/meeting-rooms') //TODO: add global path insead of this
export class MeetingRoomController {
  constructor(private meetingRoomsService: MeetingRoomsService) {}

  @Public()
  @Get(':id')
  findOneById(@Param('id') id: string) {
    return this.meetingRoomsService.findOneById(id);
  }

  @Post()
  @UsePipes(
    new ZodValidationPipe<CreateMeetingRoomDTO>(CreateMeetingRoomDTOSchema),
  )
  async create(@Body() createMeetingRoomDto: CreateMeetingRoomDTO) {
    return this.meetingRoomsService.create(createMeetingRoomDto);
  }

  @Put()
  @UsePipes(
    new ZodValidationPipe<UpdateMeetingRoomDTO>(UpdateMeetingRoomDTOSchema),
  )
  async update(@Body() updateMeetingRoomDto: UpdateMeetingRoomDTO) {
    return this.meetingRoomsService.update(updateMeetingRoomDto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.meetingRoomsService.delete(id);
  }
}
