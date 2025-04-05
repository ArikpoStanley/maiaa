import { BadRequestException } from '@nestjs/common';
import { PricingCalculator } from '../../../pricing/pricing-calculator';
import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequestState } from './booking-request.state';

import { plainToInstance } from 'class-transformer';
import { IsString, IsBoolean, IsNotEmpty, validateSync } from 'class-validator';
import { ToBoolean } from '../../../../config/utils';
import { BookingRequest } from '../../booking-request.model';
import { StripePaymentService } from '../../../../modules/payment/stripe-payment.service';

export class WaitingForVendorApprovalStateExecute {
  @IsBoolean()
  @IsNotEmpty()
  @ToBoolean()
  vendorApproval: boolean;

  @IsString()
  userId: string;
}

export class WaitingForVendorApprovalState extends BookingRequestState {
  public status: BookingRequestStatus =
    BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL;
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

  async onStateEnter(
    payload: WaitingForVendorApprovalStateExecute,
  ): Promise<void> {
    if (!payload) {
      throw new BadRequestException(
        '[WaitingForVendorApprovalState] - onStateEnter - invalid payload',
      );
    }

    const parsedPayload = plainToInstance(
      WaitingForVendorApprovalStateExecute,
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
        `[WaitingForVendorApprovalState] - onStateEnter - ${errors.toString()}`,
      );
    }
  }

  async onStateExit(
    payload: WaitingForVendorApprovalStateExecute,
  ): Promise<void> {
    if (payload.vendorApproval) {
      if (this.bookingRequest.stripePaymentIntentId) {
        await this.paymentService.cancelPaymentIntent(
          this.bookingRequest.stripePaymentIntentId,
        );
      }
      const paymentLinkResponse =
        await this.paymentService.createOrUpdatePaymentLink(
          this.bookingRequest.totalPrice,
        );
      this.bookingRequest.stripePaymentIntentId =
        paymentLinkResponse.paymentIntentId;
      //TODO: send event to notificationService in order to send email to client
      console.log(
        `[WaitingForVendorApprovalState] - onStateExit - paymentLink: ${paymentLinkResponse.paymentLink}`,
      );
    }
  }

  async execute(payload: WaitingForVendorApprovalStateExecute): Promise<void> {
    if (payload.vendorApproval) {
      const pricingCalculator: PricingCalculator = new PricingCalculator();
      const totalPrice = pricingCalculator.calculatePrice(this.bookingRequest);
      this.bookingRequest.totalPrice = totalPrice;
      this.bookingRequest.status = BookingRequestStatus.WAITING_FOR_PAYMENT;
    } else {
      this.bookingRequest.status = BookingRequestStatus.CANCELED_BY_VENDOR;
    }
  }

  async rollback(payload: WaitingForVendorApprovalStateExecute): Promise<void> {
    console.log('[WaitingForVendorApprovalState] - rollback');
  }
}
