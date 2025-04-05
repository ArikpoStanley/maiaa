import {
  InternalServerErrorException,
  NotImplementedException,
} from '@nestjs/common';
import { BookingRequest } from '../booking-request.model';
import { BookingRequestState } from './states/booking-request.state';
import { BookingRequestRepository } from '../booking-request.repository.interface';
import { BookingRequestStatus } from '../booking-request-status.enum';
import { WaitingForVendorApprovalState } from './states/waiting-for-vendor-approval.state';
import { WaitingForPaymentState } from './states/waiting-for-payment.state';
import { StripePaymentService } from '../../../modules/payment/stripe-payment.service';
import { CanceledByPlatformState } from './states/canceled-by-platform.state';
import { CanceledByVendorState } from './states/canceled-by-vendor.state';
import { ConfirmedState } from './states/confirmed.state';

export class StateMachineManager {
  constructor(
    private bookingRequestRepository: BookingRequestRepository,
    private paymentService: StripePaymentService,
  ) {}

  loadState(bookingRequest: BookingRequest): BookingRequestState {
    let retVal: BookingRequestState;

    switch (bookingRequest.status) {
      case BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL: {
        retVal = new WaitingForVendorApprovalState(
          bookingRequest,
          this.paymentService,
        );
        break;
      }
      case BookingRequestStatus.WAITING_FOR_PAYMENT: {
        retVal = new WaitingForPaymentState(
          bookingRequest,
          this.paymentService,
        );
        break;
      }
      case BookingRequestStatus.CONFIRMED: {
        retVal = new ConfirmedState(bookingRequest);
        break;
      }
      case BookingRequestStatus.CANCELED_BY_PLATFORM: {
        retVal = new CanceledByPlatformState(bookingRequest);
        break;
      }
      case BookingRequestStatus.CANCELED_BY_VENDOR: {
        retVal = new CanceledByVendorState(bookingRequest);
        break;
      }
      default: {
        throw new NotImplementedException('not implemented');
      }
    }
    return retVal;
  }

  async execute(
    userId: string,
    startState: BookingRequestState,
    payload: any,
  ): Promise<BookingRequestState> {
    let currentState: BookingRequestState = startState;
    let shouldExecute = true;
    while (shouldExecute) {
      if (!currentState) {
        throw new InternalServerErrorException(
          '[StateMachineManager] - execute - currentState can not be null',
        );
      }
      if (currentState.isFinalState()) {
        break;
      }
      const payloadWithUserId = {
        userId,
        ...payload,
      };
      try {
        await currentState.onStateEnter(payloadWithUserId);
        await currentState.execute(payloadWithUserId);
        await currentState.onStateExit(payloadWithUserId);

        const updatedBookingRequest = currentState.getBookingRequest();
        updatedBookingRequest.updatedAt = new Date();
        updatedBookingRequest.updatedBy = userId;
        const nextState = this.loadState(updatedBookingRequest);
        this.updateBookingRequestHistoryWithStateTransition(
          userId,
          currentState.status,
          nextState.status,
          updatedBookingRequest,
          payload,
        );
        await this.bookingRequestRepository.update(updatedBookingRequest);

        shouldExecute = nextState.isAutomatedState();
        currentState = nextState;
      } catch (error) {
        shouldExecute = false;
        await currentState.rollback(payloadWithUserId);
        throw new InternalServerErrorException(error);
      }
    }
    return currentState;
  }

  private updateBookingRequestHistoryWithStateTransition(
    userId: string,
    currentStateStatus: BookingRequestStatus,
    nextStateStatus: BookingRequestStatus,
    bookingRequest: BookingRequest,
    payload: any,
  ) {
    bookingRequest.history.push({
      dateTime: new Date(),
      actorId: userId,
      oldStatus: currentStateStatus,
      newStatus: nextStateStatus,
      actionPayload: { ...payload, message: 'state transition' },
    });
  }
}
