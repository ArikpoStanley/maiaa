import { StripePaymentService } from '../../../payment/stripe-payment.service';
import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequest } from '../../booking-request.model';
import { BookingRequestState } from './booking-request.state';

import { plainToInstance } from 'class-transformer';
import { IsString, IsBoolean, IsNotEmpty, validateSync } from 'class-validator';
import { ToBoolean } from '../../../../config/utils';
import { BadRequestException } from '@nestjs/common';

export class WaitingForPaymentStatePayload {
  @IsBoolean()
  @IsNotEmpty()
  @ToBoolean()
  initiatePayment: boolean;

  @IsString()
  paymentIntentId?: string;

  @IsString()
  userId: string;
}

export class WaitingForPaymentState extends BookingRequestState {
  public status: BookingRequestStatus =
    BookingRequestStatus.WAITING_FOR_PAYMENT;
  private paymentService: StripePaymentService;

  constructor(
    bookingRequest: BookingRequest,
    paymentService: StripePaymentService,
  ) {
    super(bookingRequest);
    this.paymentService = paymentService;
  }

  isAutomatedState(): boolean {
    return false;
  }
  isFinalState(): boolean {
    return false;
  }

  async onStateEnter(payload: WaitingForPaymentStatePayload): Promise<void> {
    if (!payload) {
      throw new BadRequestException(
        '[WaitingForPaymentState] - onStateEnter - invalid payload',
      );
    }

    const parsedPayload = plainToInstance(
      WaitingForPaymentStatePayload,
      payload,
      {
        enableImplicitConversion: true,
      },
    );

    const errors = validateSync(parsedPayload, {
      skipMissingProperties: false,
    });

    if (errors.length > 0) {
      throw new BadRequestException(
        `[WaitingForPaymentState] - onStateEnter - ${errors.toString()}`,
      );
    }
  }

  async onStateExit(_payload: WaitingForPaymentStatePayload): Promise<void> {
    console.log('[WaitingForPaymentState] - onStateExit');
  }

  async execute(payload: WaitingForPaymentStatePayload) {
    if (payload.initiatePayment) {
      try {
        //TODO: I need to check if client has stripe-customer-id, if not we first need to create stripe-customer for this client which will require update user on idms-service..
        // I don't like idea of creating stripe-customer in idms when somebody create account...

        //TODO: add types for StripePaymentIntent
        const paymentIntent = await this.paymentService.createPaymentIntent({
          amount: this.bookingRequest.totalPrice.amount * 100,
          currency: this.bookingRequest.totalPrice.currency,
          metadata: { bookingRequestId: this.bookingRequest.id },
        });
        // return paymentIntent.client_secret; //TODO: should I store this in database??
      } catch (error) {
        console.error('Error creating payment intent:', error);
        throw new Error('Failed to initiate payment.');
      }
    } else if (payload.paymentIntentId) {
      try {
        //TODO: add types for StripePaymentIntent
        const paymentIntent = await this.paymentService.getPaymentIntent(
          payload as any,
        );
        if (paymentIntent.status === 'succeeded') {
          this.bookingRequest.status = BookingRequestStatus.CONFIRMED;
        } else {
          console.error(
            'Payment was not successful. Payment Intent Status:',
            paymentIntent.status,
          );
          throw new Error('Payment was not successful.');
        }
      } catch (error) {
        console.error('Error retrieving payment intent:', error);
        throw new Error('Failed to verify payment.');
      }
    } else {
      this.bookingRequest.status = BookingRequestStatus.CANCELED_BY_USER;
    }
  }

  async rollback(_payload: WaitingForPaymentStatePayload): Promise<void> {
    console.log('[WaitingForPaymentState] - rollback');
  }
}
