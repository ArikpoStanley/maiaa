import { City } from 'src/modules/geo/city/city.model';
import { GalleryImageCategory } from '../../../../src/modules/meeting-rooms/gallery/gallery-image-category.enum';
import { CreateMeetingRoomDTO } from '../../../../src/modules/meeting-rooms/http/dto/create-meeting-room.dto';
import { v4 as uuidv4 } from 'uuid';
import { CancellationPolicy } from 'src/modules/cancellation-policy/cancellation-policy.model';
import { CancellationPolicyName } from '../../../../src/modules/cancellation-policy/cancellation-policy.name.enum';

const city1Id = uuidv4();
const city2Id = uuidv4();

export const mockCitiesForMeetingRoom: City[] = [
  {
    id: city1Id,
    name: 'New York',
    country: 'USA',
    neighborhoods: [],
  },
  {
    id: city2Id,
    name: 'San Francisco',
    country: 'USA',
    neighborhoods: [],
  },
];

export const mockCityNeighborhood = [
  {
    name: 'Manhattan',
    cityId: city1Id,
  },
  {
    name: 'SOMA',
    cityId: city2Id,
  },
];

export const mockCancellationPolicyForMeetingRoom: CancellationPolicy = {
  name: CancellationPolicyName.FLEXIBLE,
  duration: { amount: 24, unit: 'hours' },
};

export const mockAmenities = [
  {
    icon: 'https://example.com/icon1.jpg',
    name: 'Wi-Fi',
    description: 'High-speed internet access',
  },
  {
    icon: 'https://example.com/icon2.jpg',
    name: 'Projector',
    description: 'HD projector available',
  },
];

export const mockVenueOfferings = [{ name: 'Yoga class' }];

export const mockAccesibilityAndCertification = [
  { name: 'firstCertification' },
];

export const mockMeetingRoomData: CreateMeetingRoomDTO = {
  name: 'Example Meeting Room',
  about: 'Description of the meeting room',
  gallery: [
    {
      image: 'https://example.com/image.jpg',
      category: GalleryImageCategory.PRIMARY,
    },
    {
      image: 'https://example.com/image2.jpg',
      category: GalleryImageCategory.SECONDARY,
    },
  ],
  primaryLocation: {
    city: 'New York',
    country: 'USA',
    postalCode: 10001,
    lon: 40,
    lat: 40,
    neighborhood: 'Manhattan',
  },
  secondaryLocation: {
    city: 'San Francisco',
    country: 'USA',
    postalCode: 94103,
    lon: 40,
    lat: 37,
    neighborhood: 'SOMA',
  },
  capacity: 20,
  availability: {
    monday: { available: true, from: '08:00', to: '18:00' },
    tuesday: { available: true, from: '08:00', to: '18:00' },
    wednesday: { available: true, from: '08:00', to: '18:00' },
    thursday: { available: true, from: '08:00', to: '18:00' },
    friday: { available: true, from: '08:00', to: '18:00' },
    saturday: { available: false, from: '', to: '' },
    sunday: { available: false, from: '', to: '' },
  },
  size: 500,
  host: {
    id: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    firstName: 'John',
    lastName: 'Doe',
    image: 'https://example.com/host.jpg',
  },
  pricing: {
    options: { scheme: 'per-meeting-room' },
    half: {
      length: 4,
      rate: { amount: 200, currency: 'USD' },
      minimumCharge: { amount: 800, currency: 'USD' },
    },
    full: {
      length: 8,
      rate: { amount: 350, currency: 'USD' },
      minimumCharge: { amount: 2800, currency: 'USD' },
    },
  },
  amenities: [
    {
      icon: 'https://example.com/icon1.jpg',
      name: 'Wi-Fi',
      description: 'High-speed internet access',
    },
    {
      icon: 'https://example.com/icon2.jpg',
      name: 'Projector',
      description: 'HD projector available',
    },
  ],
  addOns: [
    {
      id: '223e4567-e89b-12d3-a456-426614174000',
      name: 'Catering Service',
      descriptions: 'Includes lunch and beverages',
      icon: 'https://example.com/catering.jpg',
      price: { amount: 150, currency: 'USD' },
    },
  ],
  styles: ['professional', 'casual'],
  eventTypes: ['boardMeeting', 'brainstorming'],
  venueOfferings: [{ name: 'Yoga class' }],
  accessibiltyAndCertifications: [{ name: 'firstCertification' }],
  transportation: [
    { name: 'Subway Station', distance: 0.5 },
    { name: 'Bus Stop', distance: 0.2 },
  ],
  activities: [
    { name: 'Fitness Center', distance: 1 },
    { name: 'Restaurants', distance: 0.3 },
  ],
  transitionTime: 30,
  cancellationPolicy: {
    name: 'Flexible Cancellation Policy',
    duration: { amount: 24, unit: 'hours' },
  },
};
