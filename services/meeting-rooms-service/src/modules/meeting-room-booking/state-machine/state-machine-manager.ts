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
import { BookingRequestHistoryItem } from '../history/booking-request-history.interface';
import { StripePaymentService } from '../../../modules/payment/stripe-payment.service';

export class StateMachineManager {
  constructor(
    private bookingRequestRepository: BookingRequestRepository,
    private paymentService: StripePaymentService,
  ) {}

  loadState(bookingRequest: BookingRequest): BookingRequestState {
    let retVal: BookingRequestState;

    switch (bookingRequest.status) {
      case BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL: {
        retVal = new WaitingForVendorApprovalState(bookingRequest);
        break;
      }
      case BookingRequestStatus.WAITING_FOR_PAYMENT: {
        retVal = new WaitingForPaymentState(
          bookingRequest,
          this.paymentService,
        );
        break;
      }
      default: {
        throw new NotImplementedException('not implemented');
      }
    }
    return retVal;
  }

  async execute(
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
      try {
        await currentState.execute(payload);
        const updatedBookingRequest = currentState.getBookingRequest();
        const nextState = this.loadState(updatedBookingRequest);
        //TODO: create history event
        await this.bookingRequestRepository.update(updatedBookingRequest);
        shouldExecute = nextState.isAutomatedState();
        currentState = nextState;
      } catch (error) {
        shouldExecute = false;
        await currentState.rollback(payload);
        throw new InternalServerErrorException(error);
      }
    }
    return currentState;
  }

  private updateBookingRequestHistory(
    bookingRequest: BookingRequest,
    historyEvent: BookingRequestHistoryItem,
  ) {
    throw new NotImplementedException(
      '[StateMachineManager] - updateBookingRequestHistory',
    );
  }
}
