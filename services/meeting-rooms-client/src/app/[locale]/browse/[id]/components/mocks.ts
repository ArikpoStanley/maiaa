import { PointOfInterest } from '@/app/[locale]/browse/types/point-of-interest';

export const MOCK_PLACES_OF_INTEREST: PointOfInterest[] = [
  {
    name: 'Tivoli Gardens',
    distance: 20,
    unit: 'm'
  },
  {
    name: 'Islands Brygge',
    distance: 120,
    unit: 'm'
  },
  {
    name: 'Frederiks Brygge',
    distance: 200,
    unit: 'm'
  }
];

export const MOCK_FOOD_AND_BARS: PointOfInterest[] = [
  {
    name: 'Fisketorvet shopping center',
    distance: 20,
    unit: 'm'
  },
  {
    name: 'Kødbyen',
    distance: 60,
    unit: 'm'
  },
  {
    name: 'Carlsberg byen',
    distance: 120,
    unit: 'm'
  }
];

export const MOCK_TRANSPORTATION: PointOfInterest[] = [
  {
    name: 'Carlsberg St. (S-tog)',
    distance: 20,
    unit: 'm'
  },
  {
    name: 'Enghavevej St. (S-tog)',
    distance: 60,
    unit: 'm'
  },
  {
    name: 'Havneholmen St. (Metro)',
    distance: 120,
    unit: 'm'
  }
];
