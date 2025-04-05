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
import Stripe from 'stripe';
import { Public } from '../../../auth/public.decorator';

@Controller('/api/v1/stripe')
export class StripePaymentController {
  constructor(
    @Inject(PAYMENT_SERVICE)
    private stripePaymentService: StripePaymentService,
    @Inject(BookingRequestService)
    private bookingRequestService: BookingRequestService,
  ) {}

  @Post('/webhook')
  @Public()
  async paymentLinkWebhook(
    @Req() req: Request,
    @Res() res: Response,
    @Headers('stripe-signature') signature: string,
  ) {
    // TODO: events should be putted in queue/event streaming (in Milestone 5 we will have kafka in infrastructure so we can do that)
    const { event } = await this.stripePaymentService.validatePaymentEvent(
      req.body,
      signature,
    );
    if (!event) {
      throw new InternalServerErrorException(
        '[StripePaymentController] - webhook - event validation failed',
      );
    }

    switch (event.type) {
      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session;

        if (session.payment_intent) {
          const paymentIntentId = session.payment_intent.toString();
          const bookingRequest =
            await this.bookingRequestService.findOneByPaymentIntentId(
              paymentIntentId,
            );
          if (!bookingRequest) {
            throw new BadRequestException(
              `[StripePaymentController] - paymentLinkWebhook - booking request not found for paymentIntentId ${paymentIntentId}`,
            );
          }
          const paymentLinkResponse =
            await this.stripePaymentService.createOrUpdatePaymentLink(
              bookingRequest.totalPrice,
              paymentIntentId,
            );
          //todo: send new email
          console.log(
            `[StripePaymentController] - webhook - updated paymentLink: ${paymentLinkResponse.paymentLink}`,
          );
        } else {
          throw new InternalServerErrorException(
            '[StripePaymentController] - webhook - paymentIntentId not included',
          );
        }
        break;
      }
      case 'payment_intent.succeeded': {
        const paymentIntentId = (event.data.object as Stripe.PaymentIntent).id;
        const bookingRequest =
          await this.bookingRequestService.findOneByPaymentIntentId(
            paymentIntentId,
          );
        if (!bookingRequest) {
          throw new BadRequestException(
            `[StripePaymentController] - paymentLinkWebhook - booking request not found for paymentIntentId ${paymentIntentId}`,
          );
        }
        await this.bookingRequestService.update(
          bookingRequest.id,
          bookingRequest.createdBy,
          {
            paymentIntentId,
          } as WaitingForPaymentStatePayload,
        );
        break;
      }
    }
    res.json({ received: true });
  }
}
