import { Module } from '@nestjs/common';
import { PAYMENT_SERVICE } from './payment.constants';
import { StripePaymentService } from './stripe-payment.service';

@Module({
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
})
export class PaymentModule {}
