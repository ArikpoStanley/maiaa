import { VenueOffer } from 'src/modules/venue-offer/venue-offer.model';
import { possibleVenueOffers } from 'src/database/constants';
import { AccessibiltyAndCertification } from 'src/modules/accessibilty-and-certification/accessibilty-and-certification.model';
import { possibleAccessibiltyAndCertification } from 'src/database/constants';
import { MeetingRoom } from 'src/modules/meeting-rooms/meeting-rooms.model';
import { possibleEventTypes } from 'src/database/constants';
import { possibleNearbyLocations } from 'src/database/constants';
import { AddOn } from 'src/modules/add-on/add-on.model';
import { ConfigService } from '@nestjs/config';
import { ExchangeRateApiInterface } from 'src/modules/exchange-rates-api/exchange-rates.api.interface';
import { PricingPlan } from 'src/modules/pricing/pricing-plan/pricing-plan.model';
import { PricingPlanType } from 'src/modules/pricing/pricing-plan/pricing-plan-type.enum';
import { ReservationType } from 'src/modules/pricing/reservation-type.enum';
import { Repository } from 'typeorm';
import { HostStatistics } from 'src/modules/host-statistics/host-statistics.model';

// Function to create a list of 3 unique random VenueOffer objects
export function getRandomVenueOffers(
  venueOfferRecords: VenueOffer[],
): VenueOffer[] {
  const shuffledNames = [...possibleVenueOffers]
    .map((entity) => entity.name)
    .sort(() => 0.5 - Math.random());
  const selectedNames = shuffledNames.slice(0, 3);

  const filteredVenueOffers = venueOfferRecords.filter((venueOffer) =>
    selectedNames.includes(venueOffer.name),
  );
  return filteredVenueOffers;
}

// Function to create a list of 3 unique random AccessibiltyAndCertification objects
export function getRandomAccessibilityAndCertifications(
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
export function getRandomEventTypes(): MeetingRoom['eventTypes'] {
  const shuffledTypes = [...possibleEventTypes].sort(() => 0.5 - Math.random());
  return shuffledTypes.slice(0, 3);
}

export function getRandomNearbyLocations(): MeetingRoom['nearbyLocations'] {
  return possibleNearbyLocations;
}

export function getRandomAddons(addonRecords: AddOn[]): AddOn[] {
  const retVal: AddOn[] = [];
  const selectedAddonsIds = Array.from({ length: 3 }, () =>
    Math.floor(Math.random() * 4),
  );
  const uniqueIds = new Set(selectedAddonsIds);

  for (const id of uniqueIds) {
    retVal.push(addonRecords[id]);
  }

  return retVal;
}

export async function createPricingPlans(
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
      configService.getOrThrow('BASE_PLATFORM_CURRENCY'),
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
      reservationConstraints: isForMeetingRoom
        ? {
            minimumCharge: parseFloat((Math.random() * 200 + 100).toFixed(2)), // Minimum charge between 100 and 300
            length: 8, // Full-day length in hours
          }
        : {
            minimumSelectionAmount: 2,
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
      configService.getOrThrow('BASE_PLATFORM_CURRENCY'),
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
      reservationConstraints: isForMeetingRoom
        ? {
            minimumCharge: parseFloat((Math.random() * 150 + 75).toFixed(2)), // Minimum charge between 75 and 225
            length: 4, // Half-day length in hours
          }
        : {
            minimumSelectionAmount: 1,
          },
    });
    const pricingPlan = await pricingPlanRepository.save(halfDayPricingPlan);
    pricingPlans.push(pricingPlan);
  }

  return pricingPlans;
}

export function createHostStatistics(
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
