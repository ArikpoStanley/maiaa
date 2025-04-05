import { BookingRequestStatus } from './booking-request-status.enum';
import { BookingRequest } from './booking-request.model';

export interface BookingRequestRepository {
  create(bookingRequest: Omit<BookingRequest, 'id'>): Promise<BookingRequest>;
  update(bookingRequest: BookingRequest): Promise<BookingRequest>;
  findOneById(bookingRequestId: string): Promise<BookingRequest | null>;
  findAllByMeetingRoomIdAndStatus(
    meetingRoomId: string,
    status?: BookingRequestStatus,
  ): Promise<BookingRequest[]>;
  findOneByPaymentIntentId(
    paymentIntentId: string,
  ): Promise<BookingRequest | null>;

  hasOverlapingForMeetingRoomIdAndApprovedByVendor(
    meetingRoomId: string,
    startTimestamp: Date,
    endTimestamp: Date,
  ): Promise<boolean>;
}
