import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { BookingRequest } from '../meeting-room-booking/booking-request.model';

@Injectable()
export class StripePaymentService {
  private stripe: Stripe;
  private stripeApiWebhookSecret: string;

  constructor(@Inject(ConfigService) private configService: ConfigService) {
    const stripeApiKey = this.configService.getOrThrow('STRIPE_API_KEY');
    this.stripeApiWebhookSecret =
      this.configService.getOrThrow('STRIPE_API_KEY');
    this.stripe = new Stripe(stripeApiKey);
  }

  async createPaymentLink(
    priceData: BookingRequest['totalPrice'],
  ): Promise<Stripe.PaymentLink> {
    try {
      const respone = await this.stripe.paymentLinks.create({
        line_items: [
          {
            quantity: 1,
            price: priceData.amount.toString(),
          },
        ],
        application_fee_percent: 0.1, // TODO: need to check that with William
        currency: priceData.currency,
      });
      return respone;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async archivePaymentLink(paymentLinkId: string): Promise<void> {
    try {
      await this.stripe.paymentLinks.update(paymentLinkId, { active: false });
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async validatePaymentLink(payload: any, signature: string) {
    let isStripePaymentLinkValid = true;
    let event: Stripe.Event | undefined = undefined;
    try {
      event = this.stripe.webhooks.constructEvent(
        payload,
        signature,
        this.stripeApiWebhookSecret,
      );
    } catch (error) {
      isStripePaymentLinkValid = false;
    } finally {
      return {
        isStripePaymentLinkValid,
        event,
      };
    }
  }
}
