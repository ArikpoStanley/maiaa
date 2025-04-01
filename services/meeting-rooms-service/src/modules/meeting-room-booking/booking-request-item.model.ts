import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { BookingRequest } from './booking-request.model';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { AddOn } from '../add-on/add-on.model';
import { PricingPlanType } from '../pricing/pricing-plan/pricing-plan-type.enum';

export type BookingRequestItemAddon = AddOn & { config: { count?: number } };
export type BookingRequestItemPricingPlan = PricingPlan;

@Entity()
export class BookingRequestItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => MeetingRoom)
  meetingRoom: MeetingRoom;

  @ManyToOne(() => BookingRequest)
  bookingRequest: BookingRequest;

  @Column()
  startDateAndTime: Date;

  @Column()
  endDateAndTime: Date;

  @Column()
  guests: number;

  @Column()
  eventType: string;

  @Column({ nullable: true })
  commentsAndSpecialRequests?: string;

  // it is the copy of meeting room pricing plan used for this booking day
  @Column('jsonb')
  pricingPlan: BookingRequestItemPricingPlan;

  // it contans copy of addon list with configuration for each addon that is specific for this booking request
  @Column('jsonb')
  addOns: BookingRequestItemAddon[];

  //TODO: this will be refined as platform progress
  get price(): { amount: number; currency: string } {
    let retVal = this.pricingPlan.amount; // we will do calculations in payment states of booking flow so we have most accurate conversion

    if (this.pricingPlan.type == PricingPlanType.PER_PERSON) {
      retVal *= this.guests;
    }

    for (let addOn of this.addOns) {
      let addOnPrice = addOn.pricingPlan.amount;

      if (addOn.pricingPlan.type === PricingPlanType.PER_PERSON) {
        addOnPrice *= addOn.config.count ?? 1;
      }
      retVal += addOnPrice;
    }
    return {
      amount: retVal,
      currency: this.pricingPlan.currency,
    };
  }
}
