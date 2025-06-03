import { MeetingRoomType } from '@/data/schemas/meeting-room';
import { PointOfInterest } from '@/app/[locale]/browse/types/point-of-interest';
import { AddOnType } from '@/app/[locale]/browse/types/add-on.type';
import { ExperienceType } from '@/app/[locale]/browse/types/experience.type';
import { GalleryImage } from '../types/gallery.type';

export const WEEKLY_SCHEDULE = [
  { day: 'monday', hours: { open: '6:30 AM', close: '10:30 PM' } },
  { day: 'tuesday', hours: { open: '6:30 AM', close: '10:30 PM' } },
  { day: 'wednesday', hours: { open: '6:30 AM', close: '10:30 PM' } },
  { day: 'thursday', hours: { open: '6:30 AM', close: '10:30 PM' } },
  { day: 'friday', hours: { open: '6:30 AM', close: '10:30 PM' } },
  { day: 'saturday', hours: { open: '10:00 AM', close: '11:00 PM' } },
  { day: 'sunday', hours: { open: '10:00 AM', close: '9:00 PM' } }
];

export const WEEKLY_SCHEDULE_24h = [
  { day: 'monday', hours: { open: '8:00', close: '17:30' } },
  { day: 'tuesday', hours: { open: '8:00', close: '17:30' } },
  { day: 'wednesday', hours: { open: '8:00', close: '17:30' } },
  { day: 'thursday', hours: { open: '8:00', close: '17:30' } },
  { day: 'friday', hours: { open: '8:00', close: '17:30' } },
  { day: 'saturday', hours: { open: '8:00', close: '17:30' } },
  { day: 'sunday', hours: { open: '8:00', close: '17:30' } }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/gallery/1.webp'
  },
  {
    src: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/gallery/2.webp'
  },
  {
    src: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/gallery/3.webp'
  },
  {
    src: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/gallery/4.webp'
  },
  {
    src: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/gallery/5.webp'
  }
];

export const OTHER_SPACES_BY_THIS_HOST: MeetingRoomType[] = [
  {
    id: '1',
    title: 'Nice meeting room in Vesterbro 1',
    description:
      'This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient sound.',
    primaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    secondaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    isFavouirte: false,
    numberOfGuests: 28,
    gallery: {
      images: [
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
          category: 'primary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
          category: 'secondary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
          category: 'tertiary'
        }
      ]
    },
    pricingPlans: [
      {
        reservationType: 'half-day',
        type: 'per-person',
        currency: 'DKK',
        amount: 2000,
        estimatedAmount: 6000
      }
    ]
  },
  {
    id: '2',
    title: 'Nice meeting room in Vesterbro 2',
    description:
      'This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient sound.',
    primaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    secondaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    isFavouirte: false,
    numberOfGuests: 28,
    gallery: {
      images: [
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
          category: 'primary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
          category: 'secondary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
          category: 'tertiary'
        }
      ]
    },
    pricingPlans: [
      {
        reservationType: 'half-day',
        type: 'per-person',
        currency: 'DKK',
        amount: 2000,
        estimatedAmount: 6000
      }
    ]
  },
  {
    id: '3',
    title: 'Nice meeting room in Vesterbro 3  ',
    description:
      'This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient sound.',
    primaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    secondaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    isFavouirte: false,
    numberOfGuests: 28,
    gallery: {
      images: [
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
          category: 'primary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
          category: 'secondary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
          category: 'tertiary'
        }
      ]
    },
    pricingPlans: [
      {
        reservationType: 'half-day',
        type: 'per-person',
        currency: 'DKK',
        amount: 2000,
        estimatedAmount: 6000
      }
    ]
  },
  {
    id: '4',
    title: 'Nice meeting room in Vesterbro 4',
    description:
      'This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient sound.',
    primaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    secondaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    isFavouirte: false,
    numberOfGuests: 28,
    gallery: {
      images: [
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
          category: 'primary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
          category: 'secondary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
          category: 'tertiary'
        }
      ]
    },
    pricingPlans: [
      {
        reservationType: 'half-day',
        type: 'per-person',
        currency: 'DKK',
        amount: 2000,
        estimatedAmount: 6000
      }
    ]
  },
  {
    id: '5',
    title: 'Nice meeting room in Vesterbro 5',
    description:
      'This modern but classic space is one of the rare jewels in Vesterbro with stylish furniture and good ambient sound.',
    primaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    secondaryLocation: {
      city: 'Copenhagen',
      neighborhood: 'Vesterbro'
    },
    isFavouirte: false,
    numberOfGuests: 28,
    gallery: {
      images: [
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
          category: 'primary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
          category: 'secondary'
        },
        {
          image: 'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
          category: 'tertiary'
        }
      ]
    },
    pricingPlans: [
      {
        reservationType: 'half-day',
        type: 'per-person',
        currency: 'DKK',
        amount: 2000,
        estimatedAmount: 6000
      }
    ]
  }
];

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

export const DETAILS_TITLE_1 = 'Modern minimalism';
export const DETAILS_TITLE_2 = 'Industrial chic';

export const SUBTITLE_1 =
  'A sleek, minimalist space with seating for eight, built-in benches, and natural light—ideal for team sessions and workshops.';
export const SUBTITLE_2 =
  'A modern space with floor-to-ceiling windows, soft seating, and industrial details—perfect for inspiring team discussions.';

export const DESCRIPTION_1 =
  'Designed for both collaboration and productivity, this modern meeting space blends Scandinavian-inspired minimalism with warm, natural materials. The spacious wooden table comfortably seats eight, making it ideal for team discussions, presentations, or creative workshops.';

export const DESCRIPTION_2 =
  'The large wooden table, surrounded by plush pink chairs, offers a comfortable setup for team discussions, brainstorming sessions, or executive meetings. Exposed ductwork and pendant lighting add an urban edge, making this space both functional and visually striking. Ideal for those seeking a unique, energizing setting for creative work and strategic planning.';

export const ADD_ONS_MOBILE: AddOnType[] = [
  {
    name: 'Morning breakfast',
    image: '/images/mocks/add-on-1.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Cursus elit proin cras integer dictum faucibus mattis risus.',
    price: 25,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'half-day'
  },
  {
    name: 'Big breakfast',
    image: '/images/mocks/add-on-2.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Massa a tincidunt morbi fames orci dui.',
    price: 60,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'full-day'
  },
  {
    name: 'Fruit',
    image: '/images/mocks/add-on-3.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  },
  {
    name: 'Afternoon coffee',
    image: '/images/mocks/add-on-4.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat in aenean augue.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  },
  {
    name: 'Fruit 2',
    image: '/images/mocks/add-on-3.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  },
  {
    name: 'Afternoon coffee 2',
    image: '/images/mocks/add-on-4.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat in aenean augue.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  }
];

export const ADD_ONS_DESKTOP: AddOnType[] = [
  {
    name: 'Morning breakfast',
    image: '/images/mocks/add-on-1-desktop.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Cursus elit proin cras integer dictum faucibus mattis risus.',
    price: 25,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'half-day'
  },
  {
    name: 'Big breakfast',
    image: '/images/mocks/add-on-2-desktop.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Massa a tincidunt morbi fames orci dui.',
    price: 60,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'full-day'
  },
  {
    name: 'Fruit',
    image: '/images/mocks/add-on-3-desktop.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  },
  {
    name: 'Afternoon coffee',
    image: '/images/mocks/add-on-4-desktop.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat in aenean augue.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  },
  {
    name: 'Fruit 2',
    image: '/images/mocks/add-on-3-desktop.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  },
  {
    name: 'Afternoon coffee 2',
    image: '/images/mocks/add-on-4-desktop.png',
    description: 'Lorem ipsum dolor sit amet consectetur. Mattis in neque faucibus volutpat in aenean augue.',
    price: 20,
    currency: 'DKK',
    priceType: 'per-person',
    availability: 'both'
  }
];

export const EXPERIENCES: ExperienceType[] = [
  {
    name: 'Tours of Carslberg Byen 1',
    image: '/images/mocks/experience-1.png',
    description:
      'Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris.',
    price: 500,
    currency: 'DKK',
    priceType: 'per-day',
    availability: 'full-day'
  },
  {
    name: 'Tours of Carslberg Byen 2',
    image: '/images/mocks/experience-1.png',
    description:
      'Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris.',
    price: 500,
    currency: 'DKK',
    priceType: 'per-day',
    availability: 'full-day'
  },
  {
    name: 'Tours of Carslberg Byen 3',
    image: '/images/mocks/experience-1.png',
    description:
      'Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris.',
    price: 500,
    currency: 'DKK',
    priceType: 'per-day',
    availability: 'full-day'
  },
  {
    name: 'Tours of Carslberg Byen 4',
    image: '/images/mocks/experience-1.png',
    description:
      'Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris.',
    price: 500,
    currency: 'DKK',
    priceType: 'per-day',
    availability: 'full-day'
  },
  {
    name: 'Tours of Carslberg Byen 5',
    image: '/images/mocks/experience-1.png',
    description:
      'Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris.',
    price: 500,
    currency: 'DKK',
    priceType: 'per-day',
    availability: 'full-day'
  },
  {
    name: 'Tours of Carslberg Byen 6',
    image: '/images/mocks/experience-1.png',
    description:
      'Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris.',
    price: 500,
    currency: 'DKK',
    priceType: 'per-day',
    availability: 'full-day'
  }
];
