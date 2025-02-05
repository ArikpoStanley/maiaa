import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Location } from '../geo/location/location.model';
import { Host } from './host/host.interface';
import { Gallery } from './gallery/gallery.interface';
import { Amenity } from '../amenity/amenity.model';
import { MeetingRoomActivity } from './activity/meeting-rooms-activitity.interface';
import { CancellationPolicy } from '../cancellation-policy/cancellation-policy.model';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { AccessibiltyAndCertification } from './accessibility-and-certification/accessibility-and-certification.interface';
import { VenueOffer } from './venue-offer/venue-offer.interface';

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
    string,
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

  @Column('json')
  amenities: Amenity[];

  @Column('json')
  addOns!: {
    id: string;
    name: string;
    descriptions: string;
    icon: string;
    price: { amount: number; currency: string };
  }[];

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
  transportation!: { name: string; distance: number }[];

  @Column('json')
  activities!: MeetingRoomActivity[];

  @Column()
  transitionTime!: number;

  @ManyToOne(() => CancellationPolicy)
  cancellationPolicy!: CancellationPolicy;

  @Column('json')
  accessibiltyAndCertifications: AccessibiltyAndCertification[];

  @Column('json')
  venueOfferings: VenueOffer[];
}
