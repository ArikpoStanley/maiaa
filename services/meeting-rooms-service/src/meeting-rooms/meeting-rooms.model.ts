import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Location } from '../geo/location/location.model';
import { Host } from './host/host.interface';
import { Gallery } from './gallery/gallery.interface';
import { Amenity } from '../amenity/amenity.model';
import { MeetingRoomActivity } from './activity/meeting-rooms-activitity.interface';
import { CancellationPolicy } from '../cancellation-policy/cancellation-policy.model';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { VenueOffer } from '../venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../accessibilty-and-certification/accessibilty-and-certification.model';
import { AddOn } from '../add-on/add-on.model';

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
    string, // replace string with days of week enum
    { available: boolean; from: string; to: string }
  >;

  @Column()
  size!: number;

  @Column('json')
  host!: Host;

  @OneToMany(() => PricingPlan, (pricingPlan) => pricingPlan.meetingRoom, {
    cascade: true,
  })
  @JoinColumn()
  pricingPlans: PricingPlan[];

  @ManyToMany(() => Amenity)
  @JoinTable({ name: 'meeting_room_amenity' })
  amenities: Amenity[];

  @ManyToMany(() => AddOn)
  @JoinTable({ name: 'meeting_room_add_on' })
  addOns: AddOn[];

  @Column('text', { array: true })
  styles!: ('professional' | 'casual' | 'privacy' | 'creative' | 'lively')[];

  @Column('text', { array: true })
  eventTypes!: (
    | 'bussinesMeeting'
    | 'teamwork'
    | 'workshop'
    | 'presentation'
    | 'kickoff'
    | 'brainstorming'
    | 'boardMeeting'
    | 'privateWorkspace'
    | 'exibition'
    | 'photoShoot'
    | 'filmProduction'
  )[];

  @Column('json')
  nearbyLocations!: {
    name: string;
    distance: string;
    category: 'places' | 'foodAndBars' | 'transportation';
  }[];

  @Column('json')
  activities!: MeetingRoomActivity[];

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
}
