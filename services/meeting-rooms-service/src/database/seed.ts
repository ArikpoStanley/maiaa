import { PricingPlan } from '../modules/pricing/pricing-plan/pricing-plan.model';
import { CityNeighborhood } from '../modules/geo/city-neighborhoods/city-neighborhoods.model';
import { City } from '../modules/geo/city/city.model';
import { Location } from '../modules/geo/location/location.model';
import { DataSource } from 'typeorm';
import { CancellationPolicy } from '../modules/cancellation-policy/cancellation-policy.model';
import { Gallery } from '../modules/meeting-rooms/gallery/gallery.interface';
import { GalleryImageCategory } from '../modules/meeting-rooms/gallery/gallery-image-category.enum';
import { Amenity } from '../modules/amenity/amenity.model';
import { MeetingRoom } from '../modules/meeting-rooms/meeting-rooms.model';
import { findAllAndDelete } from '../utils';
import { ExchangeRateApiInterface } from '../modules/exchange-rates-api/exchange-rates.api.interface';
import { VenueOffer } from '../modules/venue-offer/venue-offer.model';
import { AccessibiltyAndCertification } from '../modules/accessibilty-and-certification/accessibilty-and-certification.model';
import { AmmenityCategory } from '../modules/amenity/amenity.category.enum';
import { CancellationPolicyName } from '../modules/cancellation-policy/cancellation-policy.name.enum';
import { AddOn } from '../modules/add-on/add-on.model';
import { HostStatistics } from '../modules/host-statistics/host-statistics.model';
import { ConfigService } from '@nestjs/config';
import {
  possibleVenueOffers,
  possibleAccessibiltyAndCertification,
  avaiableHostIds,
  possibleAddOns,
  meetingRoomsImageUrls,
  possibleStyles,
} from './constants';
import {
  createHostStatistics,
  createPricingPlans,
  getRandomAddons,
  getRandomEventTypes,
  getRandomNearbyLocations,
  getRandomVenueOffers,
  getRandomAccessibilityAndCertifications,
} from '../helpers/random-data';
import { AmenitiesEnum } from '../enums/amenities.enum';
export const seedDatabase = async (
  dataSource: DataSource,
  exchangeRateApiService: ExchangeRateApiInterface,
  configService: ConfigService,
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
    for (const venueOffer of possibleVenueOffers) {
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
        name: AmenitiesEnum.AudioEquipment,
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        description: 'Professional audio equipment available',
      },
      {
        icon: 'breakout_space_icon.png',
        name: AmenitiesEnum.BreakoutSpace,
        category: AmmenityCategory.COMFORT_AND_ESSENTIALS,
        description: 'Dedicated breakout areas for group discussions',
      },
      {
        icon: 'coffee_tea_icon.png',
        name: AmenitiesEnum.CoffeeAndTea,
        category: AmmenityCategory.COMFORT_AND_ESSENTIALS,
        description: 'Complimentary coffee and tea service',
      },
      {
        icon: 'flip_chart_icon.png',
        name: AmenitiesEnum.FlipChart,
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        description: 'Flip chart and markers provided',
      },
      {
        icon: 'free_parking_icon.png',
        category: AmmenityCategory.ACCESSIBILITY_AND_CONVENIENCE,
        name: AmenitiesEnum.FreeParking,
        description: 'Free parking available on site',
      },
      {
        icon: 'lounge_area_icon.png',
        category: AmmenityCategory.COMFORT_AND_ESSENTIALS,
        name: AmenitiesEnum.LoungeArea,
        description: 'Comfortable lounge area for breaks',
      },
      {
        icon: 'note_taking_icon.png',
        name: AmenitiesEnum.NoteTakingMaterial,
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        description: 'Notepads and pens provided',
      },
      {
        icon: 'printer_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.Printer,
        description: 'Printing and scanning facilities available',
      },
      {
        icon: 'projector_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.Projector,
        description: 'HD projector available',
      },
      {
        icon: 'smart_board_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.SmartBoard,
        description: 'Interactive smart board for presentations',
      },
      {
        icon: 'television_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.Television,
        description: 'Large screen TV for presentations',
      },
      {
        icon: 'video_equipment_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.VideoEquipment,
        description: 'Video conferencing equipment available',
      },
      {
        icon: 'whiteboard_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.Whiteboard,
        description: 'Whiteboard and markers provided',
      },
      {
        icon: 'wifi_icon.png',
        category: AmmenityCategory.EQUIPMENT_AND_TECHNOLOGY,
        name: AmenitiesEnum.Wifi,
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
      addOn.pricingPlan = pricingPlans[0];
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
          const selectedStyles = possibleStyles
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
              MONDAY: { available: true, from: '09:00', to: '17:00' },
              TUESDAY: { available: true, from: '10:00', to: '17:00' },
              WEDNESDAY: { available: true, from: '8:00', to: '16:00' },
              THURSDAY: { available: true, from: '8:30', to: '16:00' },
              FRIDAY: { available: true, from: '10:00', to: '17:00' },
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
            paymentDeadlineInSeconds: Math.floor(
              Math.random() * 5 * 3600 + 3600,
            ), // values are in range from 1hour to 6 hours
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
