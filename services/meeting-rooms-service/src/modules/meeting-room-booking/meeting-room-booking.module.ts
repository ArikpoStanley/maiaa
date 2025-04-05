import { forwardRef, Module } from '@nestjs/common';
import { TypeORMBookingRequestRepository } from './booking-request.repository';
import { BOOKING_REQUEST_REPOSITORY } from './booking-request.constants';
import { BookingRequestService } from './booking-request.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingRequest } from './booking-request.model';
import { BookingRequestController } from './http/booking-request.controller';
import { PaymentModule } from '../payment/payment.module';
import { BOOKING_REQUEST_CANCELLED_BY_PLATFORM_REPOSITORY } from './cron/booking-request-cancelled-by-platform/constants';
import { TypeOrmBookingRequestCancelledByPlatformResitory } from './cron/booking-request-cancelled-by-platform/repository';
import { BookingRequestCancelledByPlatformCron } from './cron/booking-request-cancelled-by-platform/cron';
import { MeetingRoomsModule } from '../meeting-rooms/meeting-rooms.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookingRequest]),
    forwardRef(() => PaymentModule),
    MeetingRoomsModule,
  ],
  providers: [
    {
      provide: BOOKING_REQUEST_REPOSITORY,
      useClass: TypeORMBookingRequestRepository,
    },
    {
      provide: BOOKING_REQUEST_CANCELLED_BY_PLATFORM_REPOSITORY,
      useClass: TypeOrmBookingRequestCancelledByPlatformResitory,
    },
    BookingRequestService,
    BookingRequestCancelledByPlatformCron,
  ],
  exports: [BookingRequestService],
  controllers: [BookingRequestController],
})
export class MeetingRoomBookingModule {}
