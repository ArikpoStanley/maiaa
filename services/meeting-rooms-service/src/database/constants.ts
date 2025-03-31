import { AccessibilityAndCertificationsEnum } from 'src/enums/accessibility-and-certifications.enum';
import { EventTypesEnum } from 'src/enums/event-types.enum';
import { VenueOfferingsEnum } from 'src/enums/venue-offerings.enum';
import { AccessibiltyAndCertificationType } from 'src/modules/accessibilty-and-certification/accessibility-and-ceritification.type.enum';
import { AccessibiltyAndCertification } from 'src/modules/accessibilty-and-certification/accessibilty-and-certification.model';
import { VenueOfferCategory } from 'src/modules/venue-offer/venue-offer-category.enum';
import { VenueOffer } from 'src/modules/venue-offer/venue-offer.model';
import { MeetingRoom } from 'src/modules/meeting-rooms/meeting-rooms.model';
import { AddOn } from 'src/modules/add-on/add-on.model';
import { StylesEnum } from 'src/enums/styles.enum';
import { PricingPlan } from 'src/modules/pricing/pricing-plan/pricing-plan.model';
export const meetingRoomsImageUrls = [
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-4.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-5.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-6.webp',
];

export const possibleStyles = [
  StylesEnum.Bohemian,
  StylesEnum.Charming,
  StylesEnum.Industrial,
  StylesEnum.Luxurious,
  StylesEnum.Modern,
  StylesEnum.VibrantAndLively,
];

export const possibleVenueOffers: VenueOffer[] = [
  {
    name: VenueOfferingsEnum.Barista,
    category: VenueOfferCategory.CULINARY_SERVICES,
  },
  {
    name: VenueOfferingsEnum.Catering,
    category: VenueOfferCategory.CULINARY_SERVICES,
  },
  {
    name: VenueOfferingsEnum.OnsiteChef,
    category: VenueOfferCategory.CULINARY_SERVICES,
  },
  {
    name: VenueOfferingsEnum.BeerTasting,
    category: VenueOfferCategory.EXPERIENCES,
  },
  {
    name: VenueOfferingsEnum.WineTasting,
    category: VenueOfferCategory.EXPERIENCES,
  },
  {
    name: VenueOfferingsEnum.GuidedTours,
    category: VenueOfferCategory.EXPERIENCES,
  },
  {
    name: VenueOfferingsEnum.GroupActivities,
    category: VenueOfferCategory.EXPERIENCES,
  },
  {
    name: VenueOfferingsEnum.Excursions,
    category: VenueOfferCategory.EXPERIENCES,
  },
];

export const possibleAccessibiltyAndCertification: AccessibiltyAndCertification[] =
  [
    {
      name: AccessibilityAndCertificationsEnum.EasyToPark,
      type: AccessibiltyAndCertificationType.ACCESSIBILITY,
    },
    {
      name: AccessibilityAndCertificationsEnum.CloseToPublicTransportation,
      type: AccessibiltyAndCertificationType.ACCESSIBILITY,
    },
    {
      name: AccessibilityAndCertificationsEnum.Iso20121Certified,
      type: AccessibiltyAndCertificationType.CERTIFICATION,
    },
    {
      name: AccessibilityAndCertificationsEnum.GreenKeyCertified,
      type: AccessibiltyAndCertificationType.CERTIFICATION,
    },
    {
      name: AccessibilityAndCertificationsEnum.WheelchairAccessible,
      type: AccessibiltyAndCertificationType.ACCESSIBILITY,
    },
  ];

export const possibleEventTypes = [
  EventTypesEnum.Meeting,
  EventTypesEnum.Teamwork,
  EventTypesEnum.Workshop,
  EventTypesEnum.Presentation,
  EventTypesEnum.Kickoff,
  EventTypesEnum.Brainstorming,
  EventTypesEnum.BoardMeeting,
  EventTypesEnum.PrivateWorkspace,
  EventTypesEnum.Exhibition,
  EventTypesEnum.PhotoShoot,
  EventTypesEnum.FilmProduction,
  EventTypesEnum.Offsite,
];

export const possibleAddOns: AddOn[] = [
  {
    name: 'Coffee',
    descriptions: 'Fresh coffee for guests',
    image: 'coffee_icon.png',
    pricingPlan: undefined as unknown as PricingPlan,
    type: 'other',
  },
  {
    name: 'Morning breakfast',
    descriptions: 'Fresh coffee for guests',
    image: 'coffee_icon.png',
    pricingPlan: undefined as unknown as PricingPlan,
    type: 'other',
  },
  {
    name: 'Big breakfast',
    descriptions: 'Perfect breakfast for the hungry person',
    image: 'coffee_icon.png',
    pricingPlan: undefined as unknown as PricingPlan,
    type: 'other',
  },
  {
    name: 'Fruit',
    descriptions: 'Fresh fruit',
    image: 'coffee_icon.png',
    pricingPlan: undefined as unknown as PricingPlan,
    type: 'other',
  },
];

export const possibleNearbyLocations: MeetingRoom['nearbyLocations'] = [
  {
    name: 'Tivoli Garden',
    distance: '98m',
    category: 'places',
  },
  {
    name: 'Islands Brygge',
    distance: '120m',
    category: 'places',
  },
  {
    name: 'Frederiks Brygge',
    distance: '120m',
    category: 'places',
  },
  {
    name: 'Shopping center',
    distance: '20m',
    category: 'foodAndBars',
  },
  {
    name: 'Kodbyen',
    distance: '60m',
    category: 'foodAndBars',
  },
  {
    name: 'Carlsberg byen',
    distance: '120m',
    category: 'foodAndBars',
  },
  {
    name: 'Carlsberg St.',
    distance: '20m',
    category: 'transportation',
  },
  {
    name: 'Enghavevej St.',
    distance: '60m',
    category: 'transportation',
  },
  {
    name: 'Havneholmen St.',
    distance: '120m',
    category: 'transportation',
  },
];

export const avaiableHostIds = [
  '733428d2-e0d1-707e-9d86-8195e0c8f1a5', // cognito-user-id
];
