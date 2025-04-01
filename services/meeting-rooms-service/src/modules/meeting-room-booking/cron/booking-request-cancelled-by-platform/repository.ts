import { InjectRepository } from '@nestjs/typeorm';
import { BookingRequestStatus } from '../../booking-request-status.enum';
import { BookingRequest } from '../../booking-request.model';
import { BookingRequestCancelledByPlatformResitory } from './repository.interface';
import { Repository } from 'typeorm';

export class TypeOrmBookingRequestCancelledByPlatformResitory
  implements BookingRequestCancelledByPlatformResitory
{
  constructor(
    @InjectRepository(BookingRequest)
    private bookingRequestRepository: Repository<BookingRequest>,
  ) {}

  async findAllWaitingForVendorApprovalStatusAndUpdatedBefore(
    numberOfHours: number,
  ): Promise<void> {
    const qb = this.bookingRequestRepository
      .createQueryBuilder()
      .update(BookingRequest)
      .set({
        status: BookingRequestStatus.CANCELED_BY_PLATFORM,
      })
      .where('status = :status', {
        status: BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL,
      })
      .andWhere(
        `(COALESCE("updatedAt", "createdAt") + interval '${numberOfHours} hours') < CURRENT_TIMESTAMP`,
      );
    await qb.execute();
  }

  async findAllWaitingForPaymentWithExpiredPaymentTime(): Promise<void> {
    const qb = this.bookingRequestRepository
      .createQueryBuilder()
      .update(BookingRequest)
      .set({
        status: BookingRequestStatus.CANCELED_BY_PLATFORM,
      })
      .where('status = :status', {
        status: BookingRequestStatus.WAITING_FOR_PAYMENT,
      })
      .andWhere(
        `id IN ( 
          SELECT br."id" FROM booking_request br
          INNER JOIN meeting_room mr ON br."meetingRoomId" = mr."id"
          WHERE 
            (COALESCE(br."updatedAt", br."createdAt") + interval '1 second' * COALESCE(mr."paymentDeadlineInSeconds", 3600)) < CURRENT_TIMESTAMP
        )`,
      );
    await qb.execute();
  }
}
