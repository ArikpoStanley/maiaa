import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequest } from '../../booking-request.model';

export abstract class BookingRequestState {
  public status: BookingRequestStatus;

  constructor(protected bookingRequest: BookingRequest) {}
  abstract onStateEnter(payload: any): Promise<void>;
  abstract execute(payload: any): Promise<void>;
  abstract rollback(payload: any): Promise<void>;
  abstract onStateExit(payload: any): Promise<void>;
  abstract isAutomatedState(): boolean;
  abstract isFinalState(): boolean;
  getBookingRequest(): BookingRequest {
    return this.bookingRequest;
  }
}
