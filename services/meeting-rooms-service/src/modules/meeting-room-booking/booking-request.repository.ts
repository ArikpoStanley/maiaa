import { Injectable } from '@nestjs/common';
import { BookingRequestStatus } from './booking-request-status.enum';
import { BookingRequest } from './booking-request.model';
import { BookingRequestRepository } from './booking-request.repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class TypeORMBookingRequestRepository
  implements BookingRequestRepository
{
  constructor(
    @InjectRepository(BookingRequest)
    private bookingRequestRepository: Repository<BookingRequest>,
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

  async findOneByPaymentLinkId(
    paymentLinkId: string,
  ): Promise<BookingRequest | null> {
    return this.bookingRequestRepository.findOne({
      where: { stripePaymentLink: paymentLinkId },
    });
  }
}
