import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

type GetPaymentIntentResponse = Stripe.PaymentIntent;

type GetPaymentIntentRequest = {
  paymentIntentId: string;
};

type CreatePaymentIntentRequest = {
  amount: number;
  currency: string;
  metadata?: Record<string, string>;
  customerId?: string;
};

@Injectable()
export class StripePaymentService {
  private stripe: Stripe;

  constructor(@Inject(ConfigService) private configService: ConfigService) {
    const stripeApiKey = this.configService.getOrThrow('STRIPE_API_KEY');
    this.stripe = new Stripe(stripeApiKey);
  }

  async getPaymentIntent(
    payload: GetPaymentIntentRequest,
  ): Promise<GetPaymentIntentResponse> {
    return this.stripe.paymentIntents.retrieve(payload.paymentIntentId);
  }

  async createPaymentIntent(
    payload: CreatePaymentIntentRequest,
  ): Promise<GetPaymentIntentResponse> {
    const { amount, currency, metadata, customerId } = payload;

    return this.stripe.paymentIntents.create({
      amount,
      currency,
      metadata,
      customer: customerId,
    });
  }
}
