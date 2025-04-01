import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Put,
  UsePipes,
} from '@nestjs/common';
import { BookingRequestService } from '../booking-request.service';
import { BookingRequest } from '../booking-request.model';
import { BookingRequestStatus } from '../booking-request-status.enum';
import { Public } from '../../../auth/public.decorator';
import { ZodValidationPipe } from '../../../pipes/zod-validation.pipe';
import {
  CreateBookingRequestDTO,
  CreateBookingRequestDTOSchema,
} from './dto/create-booking-request.dto';
import { CreateBookingResponseDTO } from './dto/create-booking-response.dto';
import { CreateMeetingRoomResponseMapper } from './dto/create-booking-response.mapper';

@Controller('/api/v1/booking-request')
export class BookingRequestController {
  constructor(
    @Inject(BookingRequestService)
    private bookingRequestService: BookingRequestService,
  ) {}

  //TODO: add booking.request.create.dto validation
  @Public() //TODO: remove public when finish
  @Post('/')
  @UsePipes(
    new ZodValidationPipe<CreateBookingRequestDTO>(
      CreateBookingRequestDTOSchema,
    ),
  )
  async create(
    @Body() payload: CreateBookingRequestDTO,
  ): Promise<CreateBookingResponseDTO> {
    const clientId = '1'; //TODO: it should be from JWT token sent by frontend
    const createdBookingRequest = await this.bookingRequestService.create(
      payload,
      clientId,
    );
    return CreateMeetingRoomResponseMapper.map(createdBookingRequest);
  }

  @Public() //TODO: remove public when finish
  @Put(':bookingRequestId')
  async update(
    @Param('bookingRequestId') bookingRequestId: string,
    @Body() payload: any,
  ): Promise<BookingRequest> {
    const userId = '1'; //TODO: it should be from JWT token sent by frontend
    return this.bookingRequestService.update(bookingRequestId, userId, payload);
  }

  @Public() //TODO: remove public when finish
  @Get(':bookingRequestId')
  async get(
    @Param('bookingRequestId') bookingRequestId: string,
  ): Promise<CreateBookingResponseDTO | null> {
    const bookingRequest =
      await this.bookingRequestService.findOneById(bookingRequestId);
    if (!bookingRequest) {
      return null;
    }
    return CreateMeetingRoomResponseMapper.map(bookingRequest);
  }

  @Public() //TODO: remove public when finish
  @Get('/get-by-meeting-room-and-status/:meetingRoomId/:status')
  async getByMeetingRoomIdAndStatus(
    @Param('meetingRoomId') meetingRoomId: string,
    @Param('status') status?: BookingRequestStatus,
  ) {
    return this.bookingRequestService.findAllByMeetingRoomAndStatus(
      meetingRoomId,
      status,
    );
  }
}
