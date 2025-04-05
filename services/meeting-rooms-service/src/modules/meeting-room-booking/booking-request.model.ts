import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { BookingRequestStatus } from './booking-request-status.enum';
import { BookingRequestItem } from './booking-request-item.model';
import { BookingRequestHistoryItem } from './history/booking-request-history.interface';
import { AuthorshipMixin } from '../../mixin/authorship.mixin';
import { BookingRequestAdditionalInformations } from './additional-informations/booking-request-additional-informations.interface';

@Entity()
export class BookingRequest extends AuthorshipMixin(BaseEntity) {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => MeetingRoom)
  meetingRoom: MeetingRoom;

  @OneToMany(() => BookingRequestItem, (item) => item.bookingRequest, {
    cascade: true,
    eager: true,
  })
  @JoinColumn()
  items: BookingRequestItem[];

  @Column()
  clientId: string;

  @Column({
    type: 'enum',
    enum: BookingRequestStatus,
    default: BookingRequestStatus.WAITING_FOR_VENDOR_APPROVAL,
  })
  status: BookingRequestStatus;

  @Column({ type: 'jsonb', nullable: true }) //TODO: will be calculated when booking request is created
  totalPrice: {
    amount: number;
    currency: string;
  };

  @Column('jsonb')
  history: BookingRequestHistoryItem[];

  @Column('jsonb')
  additionalInformations: BookingRequestAdditionalInformations;

  @Column({ nullable: true })
  commentsAndRequestForEvent?: string;

  @Column({ nullable: true })
  stripePaymentIntentId?: string;

  get startDate(): Date | null {
    if (this.items.length) {
      const sorted = this.items
        .slice()
        .sort(
          (a, b) =>
            new Date(a.startDateAndTime).getTime() -
            new Date(b.startDateAndTime).getTime(),
        );
      return new Date(sorted[0].startDateAndTime);
    }
    return null;
  }

  get endDate(): Date | null {
    if (this.items.length) {
      const sorted = this.items
        .slice()
        .sort(
          (a, b) =>
            new Date(a.startDateAndTime).getTime() -
            new Date(b.startDateAndTime).getTime(),
        );
      return new Date(sorted[sorted.length - 1].startDateAndTime);
    }
    return null;
  }
}
