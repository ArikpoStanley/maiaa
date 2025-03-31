import { BookingRequest } from '../../booking-request.model';

export interface BookingRequestCancelledByPlatformResitory {
  findAllWaitingForVendorApprovalStatusAndUpdatedBefore(
    updateDate: Date,
  ): Promise<BookingRequest[]>;

  findAllWaitingForPaymentWithExpiredPaymentTime(): Promise<void>;
}
