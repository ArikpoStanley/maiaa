import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { BookingRequest } from './booking-request.model';

@Entity()
export class BookingRequestItem {
  @PrimaryGeneratedColumn()
  id: string;

  @ManyToOne(() => MeetingRoom)
  meetingRoom: MeetingRoom;

  @ManyToOne(() => BookingRequest)
  bookingRequest: BookingRequest;

  @Column()
  startDateAndTime: Date;

  @Column()
  endDateAndTime: Date;

  @Column('jsonb')
  configuration: any;
  //TODO: we need to know:
  //  - which meeting-room-pricing plan is selected for this day
  //  - for each addon we need to know selected pricing plan
  //  - for each experience we need to know selected pricing plan

  get price(): number {
    return 0;
  }
}
