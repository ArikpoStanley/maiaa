import {
  Controller,
  Inject,
  Post,
  Headers,
  Req,
  Res,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { StripePaymentService } from '../stripe-payment.service';
import { BookingRequestService } from '../../meeting-room-booking/booking-request.service';
import { PAYMENT_SERVICE } from '../payment.constants';
import { WaitingForPaymentStatePayload } from '../../meeting-room-booking/state-machine/states/waiting-for-payment.state';

@Controller('/api/v1/stripe')
export class StripePaymentController {
  constructor(
    @Inject(PAYMENT_SERVICE)
    private stripePaymentService: StripePaymentService,
    @Inject(BookingRequestService)
    private bookingRequestService: BookingRequestService,
  ) {}

  @Post('/payment-link/webhook')
  async paymentLinkWebhook(
    @Req() req: Request,
    @Res() res: Response,
    @Headers('stripe-signature') signature: string,
  ) {
    const { isStripePaymentLinkValid, event } =
      await this.stripePaymentService.validatePaymentLink(req, signature);
    if (!isStripePaymentLinkValid || !event) {
      throw new InternalServerErrorException(
        '[StripePaymentController] - paymentLinkWebhook - validatePaymentLink failed',
      );
    }

    const paymentLinkId = (event.data.object as unknown as any).id;
    const bookingRequest =
      await this.bookingRequestService.findOneByPaymentLinkId(paymentLinkId);

    if (!bookingRequest) {
      throw new BadRequestException(
        `[StripePaymentController] - paymentLinkWebhook - booking request not found for paymentLinkId ${paymentLinkId}`,
      );
    }

    await this.bookingRequestService.update(
      bookingRequest.id,
      bookingRequest.createdBy,
      {
        paymentLinkId,
      } as WaitingForPaymentStatePayload,
    );

    res.json({ received: true });
  }
}
