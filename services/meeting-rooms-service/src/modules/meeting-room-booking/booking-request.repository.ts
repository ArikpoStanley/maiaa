import { Injectable } from '@nestjs/common';
import { BookingRequestStatus } from './booking-request-status.enum';
import { BookingRequest } from './booking-request.model';
import { BookingRequestRepository } from './booking-request.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { BookingRequestItem } from './booking-request-item.model';

@Injectable()
export class TypeORMBookingRequestRepository
  implements BookingRequestRepository
{
  constructor(
    @InjectRepository(BookingRequest)
    private bookingRequestRepository: Repository<BookingRequest>,
    private dataSource: DataSource,
  ) {}

  create(bookingRequest: Omit<BookingRequest, 'id'>): Promise<BookingRequest> {
    return this.bookingRequestRepository.save(bookingRequest);
  }
  update(bookingRequest: BookingRequest): Promise<BookingRequest> {
    return this.bookingRequestRepository.save(bookingRequest);
  }

  findOneById(bookingRequestId: string): Promise<BookingRequest | null> {
    return this.bookingRequestRepository.findOne({
      where: { id: bookingRequestId },
      relations: ['meetingRoom'],
    });
  }

  async findAllByMeetingRoomIdAndStatus(
    meetingRoomId: string,
    status?: BookingRequestStatus,
  ): Promise<BookingRequest[]> {
    const qb = this.bookingRequestRepository.createQueryBuilder();
    qb.innerJoin(
      'meetingRoom',
      'meetingRoom',
      `meetingRoom.id = :meetingRoomId`,
      { meetingRoomId },
    );
    if (status) {
      qb.andWhere('status = :status', { status });
    }
    return qb.getMany();
  }

  async findOneByPaymentIntentId(
    paymentIntentId: string,
  ): Promise<BookingRequest | null> {
    return this.bookingRequestRepository.findOne({
      where: { stripePaymentIntentId: paymentIntentId },
    });
  }

  async hasOverlapingForMeetingRoomIdAndApprovedByVendor(
    meetingRoomId: string,
    startTimestamp: Date,
    endTimestamp: Date,
  ): Promise<boolean> {
    const [_results, count] = await this.dataSource
      .getRepository(BookingRequestItem)
      .createQueryBuilder('bri')
      .select('DISTINCT br.id', 'id')
      .innerJoin('bri.bookingRequest', 'br')
      .where('bri.meetingRoomId = :meetingRoomId', { meetingRoomId })
      .andWhere('bri.startDateAndTime <= :endTimestamp', {
        endTimestamp: endTimestamp.toISOString(),
      })
      .andWhere('bri.endDateAndTime >= :startTimestamp', {
        startTimestamp: startTimestamp.toISOString(),
      })
      .andWhere('br.status != :waitingStatus', {
        waitingStatus: BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL,
      })
      .getManyAndCount();

    return count > 0;
  }
}
