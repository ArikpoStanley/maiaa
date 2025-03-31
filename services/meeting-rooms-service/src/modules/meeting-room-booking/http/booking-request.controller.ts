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
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import {
  CreateBookingRequestDTO,
  CreateBookingRequestDTOSchema,
} from './dto/create-booking-request.dto';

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
  ): Promise<BookingRequest> {
    const clientId = '1'; //TODO: it should be from JWT token sent by frontend
    return this.bookingRequestService.create(payload, clientId);
  }

  @Public() //TODO: remove public when finish
  @Put(':bookingRequestId')
  async update(
    @Param('bookingRequestId') bookingRequestId: string,
    @Body() payload: any,
  ): Promise<BookingRequest> {
    return this.bookingRequestService.update(bookingRequestId, payload);
  }

  @Public() //TODO: remove public when finish
  @Get(':bookingRequestId')
  async get(
    @Param('bookingRequestId') bookingRequestId: string,
  ): Promise<BookingRequest | null> {
    return this.bookingRequestService.findOneById(bookingRequestId);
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
