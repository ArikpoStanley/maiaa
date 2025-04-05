import { StripePaymentService } from '../../../payment/stripe-payment.service';
import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequest } from '../../booking-request.model';
import { BookingRequestState } from './booking-request.state';

import { plainToInstance } from 'class-transformer';
import {
  IsString,
  IsBoolean,
  IsNotEmpty,
  validateSync,
  IsOptional,
} from 'class-validator';
import { ToBoolean } from '../../../../config/utils';
import { BadRequestException } from '@nestjs/common';

export class WaitingForPaymentStatePayload {
  @IsOptional()
  @IsString()
  paymentIntentId?: string;

  @IsOptional()
  @IsBoolean()
  @IsNotEmpty()
  @ToBoolean()
  canceledByUser?: boolean;

  @IsString()
  userId?: string;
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
    if (payload.paymentIntentId) {
      this.bookingRequest.status = BookingRequestStatus.CONFIRMED;
    }

    if (payload.canceledByUser) {
      if (this.bookingRequest.stripePaymentIntentId) {
        await this.paymentService.cancelPaymentIntent(
          this.bookingRequest.stripePaymentIntentId,
        );
      }
      this.bookingRequest.status = BookingRequestStatus.CANCELED_BY_USER;
    }
  }

  async rollback(_payload: WaitingForPaymentStatePayload): Promise<void> {
    console.log('[WaitingForPaymentState] - rollback');
  }
}
