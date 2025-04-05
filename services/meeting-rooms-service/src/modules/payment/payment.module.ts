import { forwardRef, Module } from '@nestjs/common';
import { PAYMENT_SERVICE } from './payment.constants';
import { StripePaymentService } from './stripe-payment.service';
import { StripePaymentController } from './http/stripe-payment.controller';
import { MeetingRoomBookingModule } from '../meeting-room-booking/meeting-room-booking.module';

@Module({
  imports: [forwardRef(() => MeetingRoomBookingModule)],
  providers: [
    {
      provide: PAYMENT_SERVICE,
      useClass: StripePaymentService,
    },
  ],
  exports: [
    {
      provide: PAYMENT_SERVICE,
      useClass: StripePaymentService,
    },
  ],
  controllers: [StripePaymentController],
})
export class PaymentModule {}
