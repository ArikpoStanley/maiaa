import { Module } from '@nestjs/common';
import { TypeORMBookingRequestRepository } from './booking-request.repository';
import { BOOKING_REQUEST_REPOSITORY } from './booking-request.constants';
import { BookingRequestService } from './booking-request.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingRequest } from './booking-request.model';
import { BookingRequestController } from './http/booking-request.controller';
import { PaymentModule } from '../payment/payment.module';

@Module({
  imports: [TypeOrmModule.forFeature([BookingRequest]), PaymentModule],
  providers: [
    {
      provide: BOOKING_REQUEST_REPOSITORY,
      useClass: TypeORMBookingRequestRepository,
    },
    BookingRequestService,
  ],
  controllers: [BookingRequestController],
})
export class MeetingRoomBookingModule {}
