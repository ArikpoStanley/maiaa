interface Location {
  city: string;
  neighborhood: string;
}

interface GalleryImage {
  image: string;
  category: string;
}

interface Gallery {
  images: GalleryImage[];
}

interface PricingPlan {
  reservationType: 'full-day' | 'half-day';
  type: 'per-person' | 'per-meeting-room';
  currency: 'USD' | 'DKK' | 'EUR';
  amount: number;
  estimatedAmount: number;
}

interface VatInfo {
  id: string;
  name: string;
  description: string;
  isVatRegistered: boolean;
  vatRate: number;
  vatAppliesTo: 'none' | 'required' | 'all';
  appliesToAddons: boolean;
  vatNumber: string | null;
}

interface Amenity {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface AddOn {
  name: string;
  descriptions: string;
  image: string;
  type: string;
  id: string;
  pricingPlan: PricingPlan;
}

interface VenueOffer {
  name: string;
  category: string;
  id: string;
}

interface AccessibilityAndCertification {
  name: string;
  type: string;
  id: string;
}

interface NearbyLocation {
  name: string;
  distance: string;
  category: string;
}

export interface DayAvailability {
  available: boolean;
  from: string;
  to: string;
}

export interface Availability {
  MONDAY: DayAvailability;
  TUESDAY: DayAvailability;
  WEDNESDAY: DayAvailability;
  THURSDAY: DayAvailability;
  FRIDAY: DayAvailability;
  SATURDAY: DayAvailability;
  SUNDAY: DayAvailability;
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  responseTime: number;
  joinedDate: string;
}

export interface MeetingRoom {
  id: string;
  title: string;
  description: string;
  about: string;
  primaryLocation: Location;
  secondaryLocation: Location;
  isFavouirte: boolean;
  numberOfGuests: number;
  gallery: Gallery;
  pricingPlans: PricingPlan[];
  capacity: number;
  size: number;
  transitionTime: number;
  paymentDeadlineInSeconds: number;
  vatInfo: VatInfo;
  amenities: Amenity[];
  addOns: AddOn[];
  venueOffers: VenueOffer[];
  accessibiltyAndCertifications: AccessibilityAndCertification[];
  eventTypes: string[];
  styles: string[];
  nearbyLocations: NearbyLocation[];
  availability: Availability;
  host: Host;
}