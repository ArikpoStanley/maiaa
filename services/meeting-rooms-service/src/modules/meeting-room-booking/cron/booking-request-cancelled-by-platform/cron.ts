import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import { BOOKING_REQUEST_CANCELLED_BY_PLATFORM_REPOSITORY } from './constants';
import { BookingRequestCancelledByPlatformResitory } from './repository.interface';

@Injectable()
export class BookingRequestCancelledByPlatformCron {
  private supperAdminResponseTimeForVendorApproval: number;

  constructor(
    @Inject(BOOKING_REQUEST_CANCELLED_BY_PLATFORM_REPOSITORY)
    private repository: BookingRequestCancelledByPlatformResitory,
    private configService: ConfigService,
  ) {
    this.supperAdminResponseTimeForVendorApproval =
      this.configService.getOrThrow(
        'SUPER_ADMIN_RESPONSE_TIME_FOR_VENDOR_APPROVAL_IN_HOURS',
      );
  }

  @Cron(CronExpression.EVERY_HOUR)
  async run() {
    await this.cancellBookingRequestInWaitingForVendorApprovalState();
    await this.cancellBookingRequestInWaitingForPaymentState();
  }

  private async cancellBookingRequestInWaitingForVendorApprovalState() {
    await this.repository.findAllWaitingForVendorApprovalStatusAndUpdatedBefore(
      this.supperAdminResponseTimeForVendorApproval,
    );
  }

  private async cancellBookingRequestInWaitingForPaymentState() {
    await this.repository.findAllWaitingForPaymentWithExpiredPaymentTime();
  }
}
