import {
  Inject,
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { StateMachineManager } from './state-machine/state-machine-manager';
import { BookingRequest } from './booking-request.model';
import { BookingRequestStatus } from './booking-request-status.enum';
import { BOOKING_REQUEST_REPOSITORY } from './booking-request.constants';
import { BookingRequestRepository } from './booking-request.repository.interface';
import { PAYMENT_SERVICE } from '../payment/payment.constants';
import { StripePaymentService } from '../payment/stripe-payment.service';

@Injectable()
export class BookingRequestService {
  private stateMachineManager: StateMachineManager;

  constructor(
    @Inject(BOOKING_REQUEST_REPOSITORY)
    private bookingRequestRepository: BookingRequestRepository,
    @Inject(PAYMENT_SERVICE)
    private paymentService: StripePaymentService,
  ) {
    this.stateMachineManager = new StateMachineManager(
      this.bookingRequestRepository,
      this.paymentService,
    );
  }

  async create(payload: any): Promise<BookingRequest> {
    throw new NotImplementedException('BookingRequestService - create');
  }

  async update(
    bookingRequestId: string,
    payload: any,
  ): Promise<BookingRequest> {
    const bookingRequest =
      await this.bookingRequestRepository.findOneById(bookingRequestId);
    if (!bookingRequest) {
      throw new NotFoundException(
        `[BookingRequestService] - update - booking request with id ${bookingRequestId} not found`,
      );
    }
    const currentState = this.stateMachineManager.loadState(bookingRequest);
    const newState = await this.stateMachineManager.execute(
      currentState,
      payload,
    );
    return newState.getBookingRequest();
  }

  async findAllByMeetingRoomAndStatus(
    meetingRoomId: string,
    status?: BookingRequestStatus,
  ): Promise<BookingRequest[]> {
    return this.bookingRequestRepository.findAllByMeetingRoomIdAndStatus(
      meetingRoomId,
      status,
    );
  }

  async findOneById(bookingRequestId: string): Promise<BookingRequest | null> {
    return this.bookingRequestRepository.findOneById(bookingRequestId);
  }
}
