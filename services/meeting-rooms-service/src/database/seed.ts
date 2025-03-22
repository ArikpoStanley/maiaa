import { PricingPlan } from '../modules/pricing/pricing-plan/pricing-plan.model';
import { CityNeighborhood } from '../modules/geo/city-neighborhoods/city-neighborhoods.model';
import { City } from '../modules/geo/city/city.model';
import { Location } from '../modules/geo/location/location.model';
import { DataSource, Repository } from 'typeorm';
import { CancellationPolicy } from '../modules/cancellation-policy/cancellation-policy.model';
import { PricingPlanType } from '../modules/pricing/pricing-plan/pricing-plan-type.enum';
import { ReservationType } from '../modules/pricing/reservation-type.enum';
import { Gallery } from '../modules/meeting-rooms/gallery/gallery.interface';
import { GalleryImageCategory } from '../modules/meeting-rooms/gallery/gallery-image-category.enum';
import { Amenity } from '../modules/amenity/amenity.model';
import { MeetingRoom } from '../modules/meeting-rooms/meeting-rooms.model';
import { findAllAndDelete } from '../utils';
import { ExchangeRateApiInterface } from '../modules/exchange-rates-api/exchange-rates.api.interface';
import { VenueOffer } from '../modules/venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../modules/accessibilty-and-certification/accessibilty-and-certification.model';
import { AccessibiltyAndCertificationType } from '../modules/accessibilty-and-certification/accessibility-and-ceritification.type.enum';
import { AmmenityCategory } from '../modules/amenity/amenity.category.enum';
import { CancellationPolicyName } from '../modules/cancellation-policy/cancellation-policy.name.enum';
import { VenueOfferCategory } from '../modules/venue-offer/venue-offer-category.enum';
import { AddOn } from '../modules/add-on/add-on.model';
import { HostStatistics } from '../modules/host-statistics/host-statistics.model';
import { ConfigService } from '@nestjs/config';

const meetingRoomsImageUrls = [
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-4.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-5.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-6.webp',
];

const possibleVeneuOffers: VenueOffer[] = [
  {
    name: 'Barista',
    category: VenueOfferCategory.CULINARY_SERVICES,
  },
  {
    name: 'Catering available',
    category: VenueOfferCategory.CULINARY_SERVICES,
  },
  {
    name: 'Onsite chef',
    category: VenueOfferCategory.CULINARY_SERVICES,
  },
  {
    name: 'Beer tasting',
    category: VenueOfferCategory.EXPERIENCES,
  },
  {
    name: 'Wine tasting',
    category: VenueOfferCategory.EXPERIENCES,
  },
  {
    name: 'Guided tour',
    category: VenueOfferCategory.EXPERIENCES,
  },
];

// Function to create a list of 3 unique random VenueOffer objects
function getRandomVenueOffers(venueOfferRecords: VenueOffer[]): VenueOffer[] {
  const shuffledNames = [...possibleVeneuOffers]
    .map((entity) => entity.name)
    .sort(() => 0.5 - Math.random());
  const selectedNames = shuffledNames.slice(0, 3);

  const filteredVenueOffers = venueOfferRecords.filter((venueOffer) =>
    selectedNames.includes(venueOffer.name),
  );
  return filteredVenueOffers;
}

const possibleAccessibiltyAndCertification: AccessibiltyAndCertification[] = [
  {
    name: 'Easy to park',
    type: AccessibiltyAndCertificationType.ACCESSIBILITY,
  },
  {
    name: 'Close to public transportation',
    type: AccessibiltyAndCertificationType.ACCESSIBILITY,
  },
  {
    name: 'ISO 20121:2024 certified',
    type: AccessibiltyAndCertificationType.CERTIFICATION,
  },
  {
    name: 'Green Key certified',
    type: AccessibiltyAndCertificationType.CERTIFICATION,
  },
];

// Function to create a list of 3 unique random AccessibiltyAndCertification objects
function getRandomAccessibilityAndCertifications(
  savedRecords: AccessibiltyAndCertification[],
): AccessibiltyAndCertification[] {
  const shuffledNames = [...possibleAccessibiltyAndCertification]
    .map((entry) => entry.name)
    .sort(() => 0.5 - Math.random());
  const selectedNames = shuffledNames.slice(0, 3);

  const filtered = savedRecords.filter((entity) =>
    selectedNames.includes(entity.name),
  );

  return filtered;
}

// Function to generate a random array of 3 unique event types
function getRandomEventTypes(): MeetingRoom['eventTypes'] {
  const possibleEventTypes = [
    'bussinesMeeting',
    'teamwork',
    'workshop',
    'presentation',
    'kickoff',
    'brainstorming',
    'boardMeeting',
    'privateWorkspace',
    'exibition',
    'photoShoot',
    'filmProduction',
  ] as const;

  const shuffledTypes = [...possibleEventTypes].sort(() => 0.5 - Math.random());
  return shuffledTypes.slice(0, 3);
}

const possibleAddOns: AddOn[] = [
  {
    name: 'Coffee',
    descriptions: 'Fresh coffee for guests',
    image: 'coffee_icon.png',
    pricingPlans: [],
    type: 'other',
  },
  {
    name: 'Morning breakfast',
    descriptions: 'Fresh coffee for guests',
    image: 'coffee_icon.png',
    pricingPlans: [],
    type: 'other',
  },
  {
    name: 'Big breakfast',
    descriptions: 'Perfect breakfast for the hungry person',
    image: 'coffee_icon.png',
    pricingPlans: [],
    type: 'other',
  },
  {
    name: 'Fruit',
    descriptions: 'Fresh fruit',
    image: 'coffee_icon.png',
    pricingPlans: [],
    type: 'other',
  },
];

const possibleNearbyLocations: MeetingRoom['nearbyLocations'] = [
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

function getRandomNearbyLocations(): MeetingRoom['nearbyLocations'] {
  return possibleNearbyLocations;
}

function getRandomAddons(addonRecords: AddOn[]): AddOn[] {
  const retVal: AddOn[] = [];
  const selectedAddonsIds = Array.from({ length: 3 }, () =>
    Math.floor(Math.random() * 4),
  );
  const uniqueIds = new Set(selectedAddonsIds);

  for (let id of uniqueIds) {
    retVal.push(addonRecords[id]);
  }

  return retVal;
}

async function createPricingPlans(
  exchangeRateApiService: ExchangeRateApiInterface,
  configService: ConfigService,
  pricingPlanRepository,
  isForMeetingRoom: boolean = true,
): Promise<PricingPlan[]> {
  const pricingPlans: PricingPlan[] = [];

  const pricingPlanTypes = [
    PricingPlanType.PER_PERSON,
    PricingPlanType.PEER_MEETING_ROOM,
  ];
  const currencies = ['DKK', 'EUR', 'USD'];

  // Create FULL_DAY and/or HALF_DAY pricing plans
  const createFullDay = Math.random() > 0.5;
  const createHalfDay = Math.random() > 0.5 || !createFullDay;

  if (createFullDay) {
    const amount = parseFloat(
      (
        Math.random() * (isForMeetingRoom ? 1000 : 10) +
        (isForMeetingRoom ? 300 : 10)
      ).toFixed(2),
    ); // Random full-day rate between 300 and 1300
    const currency = currencies[Math.floor(Math.random() * currencies.length)];
    const estimatedAmount = await exchangeRateApiService.convert(
      currency,
      configService.getOrThrow("BASE_PLATFORM_CURRENCY"),
      amount,
    );

    const fullDayPricingPlan = pricingPlanRepository.create({
      type: pricingPlanTypes[
        Math.floor(Math.random() * pricingPlanTypes.length)
      ],
      reservationType: ReservationType.FULL_DAY,
      amount: amount,
      estimatedAmount: estimatedAmount,
      currency: currency,
      reservationConstraints: isForMeetingRoom ? {
        minimumCharge: parseFloat((Math.random() * 200 + 100).toFixed(2)), // Minimum charge between 100 and 300
        length: 8, // Full-day length in hours
      }: {
        minimumSelectionAmount: 2
      },
    });
    const pricingPlan = await pricingPlanRepository.save(fullDayPricingPlan);
    pricingPlans.push(pricingPlan);
  }

  if (createHalfDay) {
    const amount = parseFloat(
      (
        Math.random() * (isForMeetingRoom ? 500 : 5) +
        (isForMeetingRoom ? 150 : 3)
      ).toFixed(2),
    ); // Random half-day rate between 150 and 650
    const currency = currencies[Math.floor(Math.random() * currencies.length)];
    const estimatedAmount = await exchangeRateApiService.convert(
      currency,
      configService.getOrThrow("BASE_PLATFORM_CURRENCY"),
      amount,
    );

    const halfDayPricingPlan = pricingPlanRepository.create({
      type: pricingPlanTypes[
        Math.floor(Math.random() * pricingPlanTypes.length)
      ],
      reservationType: ReservationType.HALF_DAY,
      amount: amount,
      estimatedAmount: estimatedAmount,
      currency: currency,
      reservationConstraints: isForMeetingRoom ? {
        minimumCharge: parseFloat((Math.random() * 150 + 75).toFixed(2)), // Minimum charge between 75 and 225
        length: 4, // Half-day length in hours
      }: {
        minimumSelectionAmount: 1
      },
    });
    const pricingPlan = await pricingPlanRepository.save(halfDayPricingPlan);
    pricingPlans.push(pricingPlan);
  }

  return pricingPlans;
}

const avaiableHostIds = [
  '733428d2-e0d1-707e-9d86-8195e0c8f1a5', // cognito-user-id
];

function createHostStatistics(
  hostStatisticsRepository: Repository<HostStatistics>,
  avaiableHostIds: string[],
) {
  const hostStatisticRecords = avaiableHostIds.map((hostId) => ({
    hostId,
    averageResponseTime: {
      amount: 2,
      unit: 'hours',
    },
  }));

  return hostStatisticsRepository.save(hostStatisticRecords);
}

export const seedDatabase = async (
  dataSource: DataSource,
  exchangeRateApiService: ExchangeRateApiInterface,
  configService: ConfigService
) => {
  try {
    console.log('Starting database seeding...');
    const cityRepository = dataSource.getRepository(City);
    const neighborhoodRepository = dataSource.getRepository(CityNeighborhood);
    const locationRepository = dataSource.getRepository(Location);
    const pricingPlanRepository = dataSource.getRepository(PricingPlan);
    const cancellationPolicyRepository =
      dataSource.getRepository(CancellationPolicy);
    const meetingRoomRepository = dataSource.getRepository(MeetingRoom);
    const amenityRepository = dataSource.getRepository(Amenity);
    const venueOfferRepository = dataSource.getRepository(VenueOffer);
    const accessibilityAndCertificationRepository = dataSource.getRepository(
      AccessibiltyAndCertification,
    );
    const addOnRepository = dataSource.getRepository(AddOn);
    const hostStatisticsRepository = dataSource.getRepository(HostStatistics);

    // Clear repositories in dependency order
    await findAllAndDelete(accessibilityAndCertificationRepository);
    await findAllAndDelete(venueOfferRepository);
    await findAllAndDelete(amenityRepository);
    await findAllAndDelete(meetingRoomRepository);
    await findAllAndDelete(cancellationPolicyRepository);
    await findAllAndDelete(addOnRepository);
    await findAllAndDelete(pricingPlanRepository);
    await findAllAndDelete(locationRepository);
    await findAllAndDelete(neighborhoodRepository);
    await findAllAndDelete(cityRepository);
    await findAllAndDelete(hostStatisticsRepository);

    // create hostStatistcs
    const savedHostStatistics = await createHostStatistics(
      hostStatisticsRepository,
      avaiableHostIds,
    );

    // create accessibiltyAndCertification
    const savedAccessibiltyAndCertification: AccessibiltyAndCertification[] =
      [];
    for (const accessibilityAndCertificationEntry of possibleAccessibiltyAndCertification) {
      const savedAccesibilityAndCertification =
        accessibilityAndCertificationRepository.create({
          name: accessibilityAndCertificationEntry.name,
          type: accessibilityAndCertificationEntry.type,
        });
      const dbAccessibilityAndCertification =
        await accessibilityAndCertificationRepository.save(
          savedAccesibilityAndCertification,
        );
      savedAccessibiltyAndCertification.push(dbAccessibilityAndCertification);
    }

    // create venue offers
    const savedVenueOffers: VenueOffer[] = [];
    for (const venueOffer of possibleVeneuOffers) {
      const savedVenueOffer = venueOfferRepository.create({
        name: venueOffer.name,
        category: venueOffer.category,
      });
      const dbVenueOffer = await venueOfferRepository.save(savedVenueOffer);
      savedVenueOffers.push(dbVenueOffer);
    }

    //create amenities
    const savedAmenities: Amenity[] = [];
    const amenitiesToSave: Amenity[] = [
      {
        icon: 'audio_equipment_icon.png',
        name: 'audioEquipment',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        description: 'Professional audio equipment available',
      },
      {
        icon: 'breakout_space_icon.png',
        name: 'breakoutSpace',
        category: AmmenityCategory.COMFORT_AND_ESSENTIALS,
        description: 'Dedicated breakout areas for group discussions',
      },
      {
        icon: 'coffee_tea_icon.png',
        name: 'coffeeAndTea',
        category: AmmenityCategory.COMFORT_AND_ESSENTIALS,
        description: 'Complimentary coffee and tea service',
      },
      {
        icon: 'flip_chart_icon.png',
        name: 'flipChart',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        description: 'Flip chart and markers provided',
      },
      {
        icon: 'free_parking_icon.png',
        category: AmmenityCategory.ACCESSIBILITY_AND_CONVENIENCE,
        name: 'freeParking',
        description: 'Free parking available on site',
      },
      {
        icon: 'lounge_area_icon.png',
        category: AmmenityCategory.COMFORT_AND_ESSENTIALS,
        name: 'loungeArea',
        description: 'Comfortable lounge area for breaks',
      },
      {
        icon: 'note_taking_icon.png',
        name: 'noteTakingMaterial',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        description: 'Notepads and pens provided',
      },
      {
        icon: 'printer_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'printer',
        description: 'Printing and scanning facilities available',
      },
      {
        icon: 'projector_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'projector',
        description: 'HD projector available',
      },
      {
        icon: 'smart_board_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'smartBoard',
        description: 'Interactive smart board for presentations',
      },
      {
        icon: 'television_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'television',
        description: 'Large screen TV for presentations',
      },
      {
        icon: 'video_equipment_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'videoEquipment',
        description: 'Video conferencing equipment available',
      },
      {
        icon: 'whiteboard_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'whiteboard',
        description: 'Whiteboard and markers provided',
      },
      {
        icon: 'wifi_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: 'wifi',
        description: 'High-speed internet available',
      },
    ];
    for (const amenityToSave of amenitiesToSave) {
      const savedAmenity = amenityRepository.create(amenityToSave);
      const dbAmenity = await amenityRepository.save(savedAmenity);
      savedAmenities.push(dbAmenity);
    }

    // Create 4 cancellation policies
    const savedCancelationPolicies: CancellationPolicy[] = [];
    const cancellationPolicies: CancellationPolicy[] = [
      {
        name: CancellationPolicyName.FLEXIBLE,
        duration: { amount: 24, unit: 'hours' },
      },
      {
        name: CancellationPolicyName.FIRM,
        duration: { amount: 7, unit: 'days' },
      },
      {
        name: CancellationPolicyName.MODERATE,
        duration: { amount: 3, unit: 'days' },
      },
      {
        name: CancellationPolicyName.STRICT,
        duration: { amount: 14, unit: 'days' },
      },
    ];

    for (const policy of cancellationPolicies) {
      const cancellationPolicy = cancellationPolicyRepository.create({
        name: policy.name,
        duration: policy.duration,
      });
      const savedCancelationPolicy =
        await cancellationPolicyRepository.save(cancellationPolicy);
      savedCancelationPolicies.push(savedCancelationPolicy);
    }

    // create AddOns with pricingPlans
    let addonRecords: AddOn[] = [];
    for (const addOn of possibleAddOns) {
      const pricingPlans: PricingPlan[] = await createPricingPlans(
        exchangeRateApiService,
        configService,
        pricingPlanRepository,
        false,
      );
      addOn.pricingPlans = pricingPlans;
      addonRecords.push(addOn);
    }
    addonRecords = await addOnRepository.save(addonRecords);

    // Array of Danish cities with neighborhoods
    const citiesWithNeighborhoods = [
      {
        name: 'Copenhagen',
        country: 'Denmark',
        neighborhoods: [
          'Nørrebro',
          'Vesterbro',
          'Østerbro',
          'Amager',
          'Christianshavn',
        ],
      },
      {
        name: 'Aarhus',
        country: 'Denmark',
        neighborhoods: [
          'Latinerkvarteret',
          'Frederiksbjerg',
          'Trøjborg',
          'Viby',
          'Risskov',
        ],
      },
      {
        name: 'Odense',
        country: 'Denmark',
        neighborhoods: ['Hunderup', 'Dalum', 'Tarup', 'Bolbro', 'Skibhus'],
      },
      {
        name: 'Aalborg',
        country: 'Denmark',
        neighborhoods: [
          'Vesterbro',
          'Nørresundby',
          'Hasseris',
          'Søndergård',
          'Aalborg Centrum',
        ],
      },
      {
        name: 'Esbjerg',
        country: 'Denmark',
        neighborhoods: [
          'Fovrfeld',
          'Kvaglund',
          'Østerbyen',
          'Sædding',
          'Vester Nebel',
        ],
      },
    ];

    for (const cityData of citiesWithNeighborhoods) {
      // Create and save the city
      const city = cityRepository.create({
        name: cityData.name,
        country: cityData.country,
      });
      const savedCity = await cityRepository.save(city);

      // Create neighborhoods and locations for the city
      for (const neighborhoodName of cityData.neighborhoods) {
        const neighborhood = neighborhoodRepository.create({
          name: neighborhoodName,
          city: savedCity, // Set the city relationship
        });
        const savedNeigborhood =
          await neighborhoodRepository.save(neighborhood);

        // Create 10 meeting rooms per neighborhood
        for (let i = 0; i < 10; i++) {
          const location = locationRepository.create({
            city: savedCity,
            neighborhood: savedNeigborhood,
            postalCode: Math.floor(5000 + Math.random() * 4000), // Random Danish postal code (5000–8999)
            lon: parseFloat((8 + Math.random() * 4).toFixed(6)), // Longitude within Denmark
            lat: parseFloat((54.5 + Math.random() * 1.5).toFixed(6)), // Latitude within Denmark
          });
          const savedLocation = await locationRepository.save(location);

          // Randomly select 3 images
          const selectedMeetingRoomImages = [...meetingRoomsImageUrls]
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

          const gallery: Gallery = {
            images: [
              {
                image: selectedMeetingRoomImages[0],
                category: GalleryImageCategory.PRIMARY,
              },
              {
                image: selectedMeetingRoomImages[1],
                category: GalleryImageCategory.SECONDARY,
              },
              {
                image: selectedMeetingRoomImages[2],
                category: GalleryImageCategory.TERTIARY,
              },
              {
                image: selectedMeetingRoomImages[1],
                category: GalleryImageCategory.OTHER,
                title: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
                subtitle:
                  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
                description:
                  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
              },
              {
                image: selectedMeetingRoomImages[2],
                category: GalleryImageCategory.OTHER,
                title: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
                subtitle:
                  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
                description:
                  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
              },
            ],
          };

          // Create pricing plan for meeting room
          const pricingPlans: PricingPlan[] = await createPricingPlans(
            exchangeRateApiService,
            configService,
            pricingPlanRepository,
            true,
          );

          // get random cancellation policy
          const savedCancelationPolicy =
            savedCancelationPolicies[
              Math.floor(Math.random() * cancellationPolicies.length)
            ];

          // Randomly select 3 styles
          const selectedStyles = [
            'professional',
            'casual',
            'privacy',
            'creative',
            'lively',
          ]
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

          const meetingRoom = meetingRoomRepository.create({
            name: `Meeting Room ${i + 1} in ${neighborhoodName}`,
            about: `A versatile meeting room located in ${neighborhoodName}, perfect for various events.`,
            gallery,
            primaryLocation: savedLocation, // Set the primary location
            secondaryLocation: savedLocation, // Set the secondary location (or use another one)
            capacity: Math.floor(Math.random() * 10 + 10), // Random capacity (10 to 20)
            size: Math.floor(Math.random() * 30 + 20), // Random size (20 to 50 m²)
            availability: {
              '2025-01-24': { available: true, from: '09:00', to: '17:00' },
            },
            hostId: avaiableHostIds[0],
            pricingPlans,
            amenities: savedAmenities,
            addOns: getRandomAddons(addonRecords),
            styles: selectedStyles as unknown as any,
            transitionTime: Math.floor(Math.random() * 15 + 5), // Random transition time (5 to 20 minutes)
            cancellationPolicy: savedCancelationPolicy,
            venueOffers: getRandomVenueOffers(savedVenueOffers),
            eventTypes: getRandomEventTypes(),
            accessibiltyAndCertifications:
              getRandomAccessibilityAndCertifications(
                savedAccessibiltyAndCertification,
              ),
            nearbyLocations: getRandomNearbyLocations(),
          });

          await meetingRoomRepository.save(meetingRoom); // Save the meeting room
        }
      }
    }

    console.log('Database seeding completed!');
  } catch (error) {
    console.error('Error during database seeding:', error);
  }
};
