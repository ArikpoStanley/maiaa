import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequest } from '../../booking-request.model';
import { BookingRequestState } from './booking-request.state';

export class CanceledByPlatformState extends BookingRequestState {
  public status: BookingRequestStatus =
    BookingRequestStatus.CANCELED_BY_PLATFORM;

  constructor(bookingRequest: BookingRequest) {
    super(bookingRequest);
  }

  isAutomatedState(): boolean {
    return false;
  }
  isFinalState(): boolean {
    return true;
  }

  async onStateEnter(payload: any): Promise<void> {}
  async execute(payload: any): Promise<void> {}
  async rollback(payload: any): Promise<void> {}
  async onStateExit(payload: any): Promise<void> {}
}
