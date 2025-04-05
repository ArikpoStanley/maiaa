import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { BookingRequest } from '../meeting-room-booking/booking-request.model';

interface PaymentLinkResponse {
  paymentIntentId: string;
  paymentLink: string;
}

@Injectable()
export class StripePaymentService {
  private stripe: Stripe;
  private stripeApiWebhookSecret: string;
  private clientFrontendUrl: string;

  constructor(@Inject(ConfigService) private configService: ConfigService) {
    const stripeApiKey = this.configService.getOrThrow('STRIPE_API_KEY');
    this.stripeApiWebhookSecret = this.configService.getOrThrow(
      'STRIPE_WEBHOOK_SIGNING_SECRET',
    );
    this.stripe = new Stripe(stripeApiKey);
    this.clientFrontendUrl = this.configService.getOrThrow(
      'CLIENT_FRONTEND_URL',
    );
  }

  async createOrUpdatePaymentLink(
    priceData: BookingRequest['totalPrice'],
    paymentIntentId?: string, // if it is passed it means that we need to checkout session expired and we need to create new checkout session for same paymentIntent
  ): Promise<PaymentLinkResponse> {
    let paymentIntent: Stripe.PaymentIntent | undefined;
    try {
      if (paymentIntentId) {
        paymentIntent =
          await this.stripe.paymentIntents.retrieve(paymentIntentId);
        if (paymentIntent?.status === 'succeeded') {
          throw new Error('Payment already completed.');
        }
      }
      if (!paymentIntent) {
        paymentIntent = await this.stripe.paymentIntents.create({
          amount: this.ammountConverterToStripeMinor(
            priceData.amount,
            priceData.currency,
          ),
          currency: priceData.currency,
        });
      }

      //TODO: session should be removed and we will use just PaymentIntent object with custom session built in our client app
      const session = await this.stripe.checkout.sessions.create({
        mode: 'payment',
        payment_intent_data: {
          metadata: { intent_id: paymentIntent.id },
        },
        line_items: [
          {
            price_data: {
              currency: paymentIntent.currency,
              unit_amount: paymentIntent.amount,
              product_data: { name: 'Custom Payment' },
            },
            quantity: 1,
          },
        ],
        success_url: `${this.clientFrontendUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${this.clientFrontendUrl}/cancel`,
      });
      return {
        paymentIntentId: paymentIntent.id,
        paymentLink: session.url as string,
      };
    } catch (error) {
      if (paymentIntent) {
        await this.cancelPaymentIntent(paymentIntent.id);
      }
      throw new InternalServerErrorException(error);
    }
  }

  async cancelPaymentIntent(paymentIntentId: string): Promise<void> {
    try {
      await this.stripe.paymentIntents.cancel(paymentIntentId); // by canceling paymentIntent then Checkout Session tied to this paymentIntent is also canceled/it is not valid any more
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async validatePaymentEvent(payload: any, signature: string) {
    let event: Stripe.Event | undefined = undefined;
    try {
      event = this.stripe.webhooks.constructEvent(
        payload,
        signature,
        this.stripeApiWebhookSecret,
      );
    } catch (error) {
      console.error(error);
      event = undefined;
    } finally {
      return {
        event,
      };
    }
  }

  private ammountConverterToStripeMinor(
    originalAmmount: number,
    currency: string,
  ): number {
    let retVal = originalAmmount;
    switch (currency.toLowerCase()) {
      case 'usd':
      case 'eur': {
        retVal *= 100; // convert to cents for other currencies we need to check stripe doc
      }
    }
    return Math.ceil(retVal);
  }
}
