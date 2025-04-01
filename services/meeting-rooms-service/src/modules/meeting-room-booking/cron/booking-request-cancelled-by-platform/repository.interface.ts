export interface BookingRequestCancelledByPlatformResitory {
  cancellBookingRequestInWaitingForVendorApprovalState(
    numberOfDays: number,
  ): Promise<void>;

  cancellBookingRequestInWaitingForPaymentState(): Promise<void>;
}
