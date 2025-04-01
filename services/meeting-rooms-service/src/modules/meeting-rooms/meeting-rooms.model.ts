import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Location } from '../geo/location/location.model';
import { Host } from './host/host.interface';
import { Gallery } from './gallery/gallery.interface';
import { Amenity } from '../amenity/amenity.model';
import { CancellationPolicy } from '../cancellation-policy/cancellation-policy.model';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { VenueOffer } from '../venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../accessibilty-and-certification/accessibilty-and-certification.model';
import { AddOn } from '../add-on/add-on.model';
import { EventTypesEnum } from '../../enums/event-types.enum';
import { StylesEnum } from '../../enums/styles.enum';
import { Weekday } from '../../enums/weekday.enum';

@Entity()
export class MeetingRoom {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  name: string;

  @Column()
  about: string;

  @Column('json')
  gallery: Gallery;

  @OneToOne(() => Location, { cascade: true })
  @JoinColumn()
  primaryLocation: Location;

  @OneToOne(() => Location, { cascade: true, nullable: true })
  @JoinColumn()
  secondaryLocation?: Location;

  @Column()
  capacity: number;

  @Column('json')
  availability!: Record<
    Weekday,
    { available: boolean; from: string; to: string }
  >;

  @Column()
  size!: number;

  host!: Host;

  @Column()
  hostId: string;

  @ManyToMany(() => PricingPlan, {
    cascade: true,
  })
  @JoinTable({ name: 'meeting_room_pricing_plan' })
  pricingPlans: PricingPlan[];

  @ManyToMany(() => Amenity)
  @JoinTable({ name: 'meeting_room_amenity' })
  amenities: Amenity[];

  @ManyToMany(() => AddOn)
  @JoinTable({ name: 'meeting_room_add_on' })
  addOns: AddOn[];

  @Column('text', { array: true })
  styles!: (
    | StylesEnum.Bohemian
    | StylesEnum.Charming
    | StylesEnum.Industrial
    | StylesEnum.Luxurious
    | StylesEnum.Modern
    | StylesEnum.VibrantAndLively
  )[];
  @Column('text', { array: true })
  eventTypes!: (
    | EventTypesEnum.Meeting
    | EventTypesEnum.Teamwork
    | EventTypesEnum.Workshop
    | EventTypesEnum.Presentation
    | EventTypesEnum.Kickoff
    | EventTypesEnum.Brainstorming
    | EventTypesEnum.BoardMeeting
    | EventTypesEnum.PrivateWorkspace
    | EventTypesEnum.Exhibition
    | EventTypesEnum.PhotoShoot
    | EventTypesEnum.FilmProduction
    | EventTypesEnum.Offsite
  )[];

  @Column('json')
  nearbyLocations!: {
    name: string;
    distance: string;
    category: 'places' | 'foodAndBars' | 'transportation';
  }[];

  @Column()
  transitionTime!: number;

  @ManyToOne(() => CancellationPolicy)
  cancellationPolicy!: CancellationPolicy;

  @ManyToMany(() => AccessibiltyAndCertification)
  @JoinTable({ name: 'meeting_room_accessibility_and_certification' })
  accessibiltyAndCertifications: AccessibiltyAndCertification[];

  @ManyToMany(() => VenueOffer)
  @JoinTable({ name: 'meeting_room_venue_offer' })
  venueOffers: VenueOffer[];

  @Column('integer')
  paymentDeadlineInSeconds: number;
  // this is config set by vendor for each meeting room so he can controll how much time client has to pay booking request for this meeting room.

  getAvaiablityForDay(day: string): {
    available: boolean;
    from: string;
    to: string;
  } {
    const upperDay = day?.toUpperCase() as Weekday;

    if (!(upperDay in Weekday)) {
      return { available: false, from: '', to: '' };
    }

    const availability = this.availability[upperDay];

    return availability
      ? { available: true, from: availability.from, to: availability.to }
      : { available: false, from: '', to: '' };
  }
}
