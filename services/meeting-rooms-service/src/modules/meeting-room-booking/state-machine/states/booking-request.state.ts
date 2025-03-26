import { BookingRequest } from '../../booking-request.model';

export abstract class BookingRequestState {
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
