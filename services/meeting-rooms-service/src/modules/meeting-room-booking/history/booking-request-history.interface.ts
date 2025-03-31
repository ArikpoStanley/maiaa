import { BookingRequestStatus } from '../booking-request-status.enum';

export interface BookingRequestHistoryItem {
  dateTime: Date; //UTC datetime object
  actorId: string; // userId or platform
  oldStatus: BookingRequestStatus | undefined;
  newStatus: BookingRequestStatus;
  actionPayload: any;
}
