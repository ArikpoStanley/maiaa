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

  findAllWaitingForVendorApprovalStatusAndUpdatedBefore(
    updateDate: Date,
  ): Promise<BookingRequest[]> {
    const qb =
      this.bookingRequestRepository.createQueryBuilder('bookingRequest');

    qb.innerJoin('bookingRequest.meetingRoom', 'meetingRoom')
      .update()
      .set({
        status: BookingRequestStatus.CANCELED_BY_PLATFORM,
      })
      .where('bookingRequest.status = :status', {
        status: BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL,
      })
      .andWhere('bookingRequest.updatedAt < :updateDate', {
        updateDate: updateDate.toISOString(),
      })
      .execute();

    qb.innerJoin('bookingRequest.meetingRoom', 'meetingRoom');
    qb.where('status = :status', {
      status: BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL,
    });
    qb.andWhere('updatedAt < :updateDate', { updateDate });
    return qb.getMany();
  }

  findAllWaitingForPaymentWithExpiredPaymentTime(): Promise<void> {
    const qb =
      this.bookingRequestRepository.createQueryBuilder('bookingRequest');

    qb.innerJoin('bookingRequest.meetingRoom', 'meetingRoom')
      .where('bookingRequest.status = :status', {
        status: BookingRequestStatus.WAITING_FOR_PAYMENT,
      })
      //todo: double check this condition
      .andWhere(
        "bookingRequest.updatedAt + (meetingRoom.paymentDeadlineInSeconds || ' seconds')::interval < :now",
        {
          now: new Date().toISOString(),
        },
      )
      .update()
      .set({
        status: BookingRequestStatus.CANCELED_BY_PLATFORM,
      });

    return qb.execute();
  }
}
