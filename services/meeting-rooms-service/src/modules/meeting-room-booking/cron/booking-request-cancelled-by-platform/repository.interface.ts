export interface BookingRequestCancelledByPlatformResitory {
  findAllWaitingForVendorApprovalStatusAndUpdatedBefore(
    numberOfDays: number,
  ): Promise<void>;

  findAllWaitingForPaymentWithExpiredPaymentTime(): Promise<void>;
}
