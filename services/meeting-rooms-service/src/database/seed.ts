import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { CityNeighborhood } from '../geo/city-neighborhoods/city-neighborhoods.model';
import { City } from '../geo/city/city.model';
import { Location } from '../geo/location/location.model';
import { DataSource } from 'typeorm';
import { CancellationPolicy } from '../cancellation-policy/cancellation-policy.model';
import { PricingPlanType } from '../pricing/pricing-plan/pricing-plan-type.enum';
import { ReservationType } from '../pricing/reservation-type.enum';
import { Gallery } from '../meeting-rooms/gallery/gallery.interface';
import { GalleryImageCategory } from '../meeting-rooms/gallery/gallery-image-category.enum';
import { Host } from '../meeting-rooms/host/host.interface';
import { Amenity } from '../amenity/amenity.model';
import { MeetingRoomActivity } from '../meeting-rooms/activity/meeting-rooms-activitity.interface';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { findAllAndDelete } from '../utils';
import { ExchangeRateApiInterface } from '../exchange-rates-api/exchange-rates.api.interface';
import { VenueOffer } from '../venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../accessibilty-and-certification/accessibilty-and-certification.model';


const meetingRoomsImageUrls = [
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-1.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-2.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-3.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-4.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-5.webp',
  'https://maiaa-public.s3.eu-central-1.amazonaws.com/meeting-rooms-images/dev/meeting-room-6.webp',
]

const possibleVeneuOfferNames = [
  'Barista',
  'Catering available',
  'Onsite chef',
  'Beer tasting',
  'Wine tasting',
  'Guided tour',
];

// Function to create a list of 3 unique random VenueOffer objects
function getRandomVenueOffers(venueOfferRecords: VenueOffer[]): VenueOffer[] {
  const shuffledNames = [...possibleVeneuOfferNames].sort(
    () => 0.5 - Math.random(),
  );
  const selectedNames = shuffledNames.slice(0, 3);

  const filteredVenueOffers = venueOfferRecords.filter((venueOffer) =>
    selectedNames.includes(venueOffer.name),
  );
  return filteredVenueOffers;
}

const possibleAccessibiltyAndCertificationNames = [
  'Easy to park',
  'Close to public transportation',
  'ISO 20121:2024 certified',
  'Green Key certified',
];

// Function to create a list of 3 unique random AccessibiltyAndCertification objects
function getRandomAccessibilityAndCertifications(
  savedRecords: AccessibiltyAndCertification[],
): AccessibiltyAndCertification[] {
  const shuffledNames = [...possibleAccessibiltyAndCertificationNames].sort(
    () => 0.5 - Math.random(),
  );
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

export const seedDatabase = async (
  dataSource: DataSource,
  exchangeRateApiService: ExchangeRateApiInterface,
) => {
  try {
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

    // Clear repositories in dependency order
    await findAllAndDelete(accessibilityAndCertificationRepository);
    await findAllAndDelete(venueOfferRepository);
    await findAllAndDelete(amenityRepository);
    await findAllAndDelete(meetingRoomRepository);
    await findAllAndDelete(cancellationPolicyRepository);
    await findAllAndDelete(pricingPlanRepository);
    await findAllAndDelete(locationRepository);
    await findAllAndDelete(neighborhoodRepository);
    await findAllAndDelete(cityRepository);

    // create accessibiltyAndCertification
    const savedAccessibiltyAndCertification: AccessibiltyAndCertification[] =
      [];
    for (const name of possibleAccessibiltyAndCertificationNames) {
      const savedAccesibilityAndCertification =
        accessibilityAndCertificationRepository.create({
          name: name,
        });
      const dbAccessibilityAndCertification =
        await accessibilityAndCertificationRepository.save(
          savedAccesibilityAndCertification,
        );
      savedAccessibiltyAndCertification.push(dbAccessibilityAndCertification);
    }

    // create venue offers
    const savedVenueOffers: VenueOffer[] = [];
    for (const venueOfferName of possibleVeneuOfferNames) {
      const savedVenueOffer = venueOfferRepository.create({
        name: venueOfferName,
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
        description: 'Professional audio equipment available',
      },
      {
        icon: 'breakout_space_icon.png',
        name: 'breakoutSpace',
        description: 'Dedicated breakout areas for group discussions',
      },
      {
        icon: 'coffee_tea_icon.png',
        name: 'coffeeAndTea',
        description: 'Complimentary coffee and tea service',
      },
      {
        icon: 'flip_chart_icon.png',
        name: 'flipChart',
        description: 'Flip chart and markers provided',
      },
      {
        icon: 'free_parking_icon.png',
        name: 'freeParking',
        description: 'Free parking available on site',
      },
      {
        icon: 'lounge_area_icon.png',
        name: 'loungeArea',
        description: 'Comfortable lounge area for breaks',
      },
      {
        icon: 'note_taking_icon.png',
        name: 'noteTakingMaterial',
        description: 'Notepads and pens provided',
      },
      {
        icon: 'printer_icon.png',
        name: 'printer',
        description: 'Printing and scanning facilities available',
      },
      {
        icon: 'projector_icon.png',
        name: 'projector',
        description: 'HD projector available',
      },
      {
        icon: 'smart_board_icon.png',
        name: 'smartBoard',
        description: 'Interactive smart board for presentations',
      },
      {
        icon: 'television_icon.png',
        name: 'television',
        description: 'Large screen TV for presentations',
      },
      {
        icon: 'video_equipment_icon.png',
        name: 'videoEquipment',
        description: 'Video conferencing equipment available',
      },
      {
        icon: 'whiteboard_icon.png',
        name: 'whiteboard',
        description: 'Whiteboard and markers provided',
      },
      {
        icon: 'wifi_icon.png',
        name: 'wifi',
        description: 'High-speed internet available',
      }
    ];
    for (const amenityToSave of amenitiesToSave) {
      const savedAmenity = amenityRepository.create(amenityToSave);
      const dbAmenity = await amenityRepository.save(savedAmenity);
      savedAmenities.push(dbAmenity);
    }

    // Create 4 cancellation policies
    const savedCancelationPolicies: CancellationPolicy[] = [];
    const cancellationPolicies: CancellationPolicy[] = [
      { name: 'flexible', duration: { amount: 24, unit: 'hours' } },
      { name: 'firm', duration: { amount: 7, unit: 'days' } },
      { name: 'moderate', duration: { amount: 3, unit: 'days' } },
      { name: 'strict', duration: { amount: 14, unit: 'days' } },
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
              { image: selectedMeetingRoomImages[0], category: GalleryImageCategory.PRIMARY },
              {
                image: selectedMeetingRoomImages[1],
                category: GalleryImageCategory.SECONDARY,
              },
              { image: selectedMeetingRoomImages[2], category: GalleryImageCategory.TERTIARY },
            ],
          };

          const host: Host = {
            id: '1',
            firstName: 'John',
            lastName: 'Doe',
            image: 'path_to_host_image',
          };

          const activities: MeetingRoomActivity[] = [
            { name: 'Presentation', distance: Math.random() * 10 },
            { name: 'Workshop', distance: Math.random() * 10 },
          ];

          // Create pricing plan for meeting room
          const pricingPlanTypes = [
            PricingPlanType.PER_PERSON,
            PricingPlanType.PEER_MEETING_ROOM,
          ];
          const currencies = ['DKK', 'EUR', 'USD'];

          const pricingPlans: PricingPlan[] = [];

          // Create FULL_DAY and/or HALF_DAY pricing plans
          const createFullDay = Math.random() > 0.5;
          const createHalfDay = Math.random() > 0.5 || !createFullDay;

          if (createFullDay) {
            const amount = parseFloat((Math.random() * 1000 + 300).toFixed(2)); // Random full-day rate between 300 and 1300
            const currency =
              currencies[Math.floor(Math.random() * currencies.length)];
            const estimatedAmount = await exchangeRateApiService.convert(
              currency,
              'EUR',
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
              reservationConstraints: {
                minimumCharge: parseFloat(
                  (Math.random() * 200 + 100).toFixed(2),
                ), // Minimum charge between 100 and 300
                length: 8, // Full-day length in hours
              },
            });
            const pricingPlan =
              await pricingPlanRepository.save(fullDayPricingPlan);
            pricingPlans.push(pricingPlan);
          }

          if (createHalfDay) {
            const amount = parseFloat((Math.random() * 500 + 150).toFixed(2)); // Random half-day rate between 150 and 650
            const currency =
              currencies[Math.floor(Math.random() * currencies.length)];
            const estimatedAmount = await exchangeRateApiService.convert(
              currency,
              'EUR',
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
              reservationConstraints: {
                minimumCharge: parseFloat(
                  (Math.random() * 150 + 75).toFixed(2),
                ), // Minimum charge between 75 and 225
                length: 4, // Half-day length in hours
              },
            });
            const pricingPlan =
              await pricingPlanRepository.save(halfDayPricingPlan);
            pricingPlans.push(pricingPlan);
          }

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
            host,
            pricingPlans,
            amenities: savedAmenities,
            addOns: [
              {
                id: '1',
                name: 'Coffee',
                descriptions: 'Fresh coffee for guests',
                icon: 'coffee_icon.png',
                price: { amount: 10, currency: 'DKK' },
              },
            ],
            styles: selectedStyles as unknown as any,
            transportation: [{ name: 'Metro', distance: Math.random() * 2 }],
            activities,
            transitionTime: Math.floor(Math.random() * 15 + 5), // Random transition time (5 to 20 minutes)
            cancellationPolicy: savedCancelationPolicy,
            venueOffers: getRandomVenueOffers(savedVenueOffers),
            eventTypes: getRandomEventTypes(),
            accessibiltyAndCertifications:
              getRandomAccessibilityAndCertifications(
                savedAccessibiltyAndCertification,
              ),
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
