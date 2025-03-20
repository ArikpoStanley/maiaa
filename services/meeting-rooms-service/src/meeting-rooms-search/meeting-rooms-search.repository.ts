import { InjectRepository } from '@nestjs/typeorm';
import { FilterPricingValue } from './http/dto/meeting-room-search.request.dto';
import {
  MeetingRoomsSearchInput,
  MeetingRoomsSearchOutput,
  MeetingRoomsSearchRepository,
} from './meeting-rooms-search.repository.interface';
import { Injectable } from '@nestjs/common';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { Brackets, DataSource, Repository, SelectQueryBuilder } from 'typeorm';
import { ReservationType } from '../pricing/reservation-type.enum';
import { PricingPlanType } from '../pricing/pricing-plan/pricing-plan-type.enum';

@Injectable()
export class TypeORMMeetingRoomsSearchRepository
  implements MeetingRoomsSearchRepository
{
  constructor(
    @InjectRepository(MeetingRoom)
    private repository: Repository<MeetingRoom>,
    private dataSource: DataSource,
  ) {}

  private filterByPricingPlan(
    qb: SelectQueryBuilder<MeetingRoom>,
    filterInput?: FilterPricingValue,
  ): { qb: SelectQueryBuilder<MeetingRoom> } {
    let isFullDay = true;
    let isHalfDay = true;
    let isPerPerson = true;
    let isPerMeetingRoom = true;

    if (!filterInput) {
      qb.innerJoin('meetingRoom.pricingPlans', 'pricingPlan');
      return { qb };
    }

    if (filterInput.isFullDay) {
      isHalfDay = false; // user wants to search just by fullDay options
    }
    if (filterInput.isHalfDay) {
      isFullDay = false; // user wants to search just by half day options
    }

    if (filterInput.isPerPerson) {
      isPerMeetingRoom = false;
    }
    if (filterInput.isPerMeetingRoom) {
      isPerPerson = false; // user wants to search just by isPerMeetingRoom options
    }

    const justFullDay = isFullDay && !isHalfDay;
    const justHalfDay = !isFullDay && isHalfDay;
    const justPerPerson = isPerPerson && !isPerMeetingRoom;
    const justPerMeetingRoom = !isPerPerson && isPerMeetingRoom;

    if (justFullDay) {
      if (justPerPerson) {
        // justFullDay == true && justHalfDay == false && justPerPerson == true && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            pricingType: PricingPlanType.PER_PERSON,
            reservationType: ReservationType.FULL_DAY,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      } else if (justPerMeetingRoom) {
        // justFullDay == true && justHalfDay == false && justPerPerson == false && justPerMeetingRoom = true

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            pricingType: PricingPlanType.PEER_MEETING_ROOM,
            reservationType: ReservationType.FULL_DAY,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      } else {
        // justFullDay == true && justHalfDay == false && justPerPerson == false && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.reservationType = :reservationType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            reservationType: ReservationType.FULL_DAY,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      }
    } else if (justHalfDay) {
      if (justPerPerson) {
        // justFullDay == false && justHalfDay == true && justPerPerson == true && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            pricingType: PricingPlanType.PER_PERSON,
            reservationType: ReservationType.HALF_DAY,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      } else if (justPerMeetingRoom) {
        // justFullDay == false && justHalfDay == true && justPerPerson == false && justPerMeetingRoom = true

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            pricingType: PricingPlanType.PEER_MEETING_ROOM,
            reservationType: ReservationType.HALF_DAY,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      } else {
        // justFullDay == false && justHalfDay == true && justPerPerson == false && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.reservationType = :reservationType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            reservationType: ReservationType.HALF_DAY,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      }
    } else {
      if (justPerPerson) {
        // justFullDay == true && justHalfDay == true && justPerPerson == true && justPerMeetingRoom = false
        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            pricingType: PricingPlanType.PER_PERSON,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      } else if (justPerMeetingRoom) {
        // justFullDay == true && justHalfDay == true && justPerPerson == false && justPerMeetingRoom = true
        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            pricingType: PricingPlanType.PEER_MEETING_ROOM,
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      } else {
        // justFullDay == true && justHalfDay == true && justPerPerson == true && justPerMeetingRoom = true
        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.estimatedAmount >= :minPrice AND pricingPlan.estimatedAmount <= :maxPrice',
          {
            minPrice: filterInput.min,
            maxPrice: filterInput.max,
          },
        );
      }
    }

    return { qb };
  }

  private filter(
    qb: SelectQueryBuilder<MeetingRoom>,
    filterInput?: MeetingRoomsSearchInput['filter'],
  ): { qb: SelectQueryBuilder<MeetingRoom> } {
    if (filterInput?.cancellationPolicy) {
      qb.innerJoin(
        'meetingRoom.cancellationPolicy',
        'cancellationPolicy',
        'cancellationPolicy.name = :cancellationPolicyName',
        {
          cancellationPolicyName: filterInput?.cancellationPolicy,
        },
      );
    }

    if (filterInput?.styles) {
      qb.andWhere('meetingRoom.styles @> ARRAY[:...styles]::text[]', {
        styles: Array.isArray(filterInput?.styles)
          ? filterInput.styles
          : [filterInput.styles],
      });
    }

    if (filterInput?.eventTypes) {
      qb.andWhere('meetingRoom.eventTypes @> ARRAY[:...eventTypes]::text[]', {
        eventTypes: Array.isArray(filterInput?.eventTypes)
          ? filterInput?.eventTypes
          : [filterInput.eventTypes],
      });
    }

    if (filterInput?.accesibilityAndCertifications) {
      qb.innerJoin(
        'meetingRoom.accessibiltyAndCertifications',
        'accessibiltyAndCertification',
        'accessibiltyAndCertification.name IN (:...accessibiltyAndCertificationNames)',
        {
          accessibiltyAndCertificationNames:
            filterInput?.accesibilityAndCertifications,
        },
      );
      qb.andHaving(
        'COUNT(DISTINCT accessibiltyAndCertification.id) = :certificationsCount',
        {
          certificationsCount:
            filterInput?.accesibilityAndCertifications.length,
        },
      );
    }

    if (filterInput?.amenities) {
      qb.innerJoin(
        'meetingRoom.amenities',
        'amenity',
        'amenity.name IN (:...amenityNames)',
        {
          amenityNames: filterInput?.amenities,
        },
      );
      qb.andHaving('COUNT(DISTINCT amenity.id) = :amenitiesCount', {
        amenitiesCount: filterInput?.amenities.length,
      });
    }

    if (filterInput?.venueOfferings) {
      qb.innerJoin(
        'meetingRoom.venueOffers',
        'venueOffer',
        'venueOffer.name IN (:...venueOfferNames)',
        {
          venueOfferNames: filterInput?.venueOfferings,
        },
      );
      qb.andHaving('COUNT(DISTINCT venueOffer.id) = :venueOffersCount', {
        venueOffersCount: filterInput?.venueOfferings.length,
      });
    }

    ({ qb } = this.filterByPricingPlan(
      qb,
      filterInput?.pricing as unknown as FilterPricingValue,
    ));

    return { qb };
  }

  private searchByLocation(
    qb: SelectQueryBuilder<MeetingRoom>,
    locatinInput: MeetingRoomsSearchInput['location'],
  ): { qb: SelectQueryBuilder<MeetingRoom> } {
    qb.innerJoin('meetingRoom.primaryLocation', 'primaryLocation');
    qb.innerJoin('primaryLocation.city', 'primaryCity');
    qb.innerJoin('primaryLocation.neighborhood', 'primaryCityNeighborhood');

    qb.leftJoin('meetingRoom.secondaryLocation', 'secondaryLocation');
    qb.leftJoin('secondaryLocation.city', 'secondaryCity');
    qb.leftJoin('secondaryLocation.neighborhood', 'secondaryCityNeighborhood');

    if (locatinInput) {
      if (locatinInput.neighborhood) {
        qb.andWhere(
          new Brackets((qb) => {
            qb.where(
              'primaryCity.country = :primaryCityCountry AND primaryCity.name = :primaryCityName AND primaryCityNeighborhood.name = :primaryNeighborhoodName',
              {
                primaryCityCountry: locatinInput.country,
                primaryCityName: locatinInput.city,
                primaryNeighborhoodName: locatinInput.neighborhood,
              },
            ).orWhere(
              'secondaryCity.country = :secondaryCityCountry AND secondaryCity.name = :secondaryCityName AND secondaryCityNeighborhood.name = :secondaryNeighborhoodName',
              {
                secondaryCityCountry: locatinInput.country,
                secondaryCityName: locatinInput.city,
                secondaryNeighborhoodName: locatinInput.neighborhood,
              },
            );
          }),
        );
      } else if (locatinInput.city) {
        // just by city and country search no by neighborhood since it is not specified
        qb.andWhere(
          new Brackets((qb) => {
            qb.where(
              'primaryCity.country = :primaryCityCountry AND primaryCity.name = :primaryCityName',
              {
                primaryCityCountry: locatinInput.country,
                primaryCityName: locatinInput.city,
              },
            ).orWhere(
              'secondaryCity.country = :secondaryCityCountry AND secondaryCity.name = :secondaryCityName',
              {
                secondaryCityCountry: locatinInput.country,
                secondaryCityName: locatinInput.city,
              },
            );
          }),
        );
      }
    }
    return { qb };
  }

  private initSearchQueryBuilder(
    searchInput: MeetingRoomsSearchInput,
  ): SelectQueryBuilder<any> {
    let searchSubQueryBuilder =
      this.repository.createQueryBuilder('meetingRoom');

    if (searchInput.numberOfGuests) {
      searchSubQueryBuilder.where('meetingRoom.capacity >= :numberOfGuests', {
        numberOfGuests: searchInput.numberOfGuests,
      });
    }

    if (searchInput.hostId) {
      searchSubQueryBuilder.andWhere(`"meetingRoom"."host"->>'id' = :hostId`, {
        hostId: searchInput.hostId,
      });
    }

    ({ qb: searchSubQueryBuilder } = this.searchByLocation(
      searchSubQueryBuilder,
      searchInput.location,
    ));
    // TODO: date is not important for now since we don't have reservations so all meeting rooms are avaiable by date
    if (searchInput.date) {
    }

    ({ qb: searchSubQueryBuilder } = this.filter(
      searchSubQueryBuilder,
      searchInput.filter,
    ));

    searchSubQueryBuilder
      .addGroupBy('meetingRoom.id')
      .addGroupBy('primaryCity.name')
      .addGroupBy('primaryCityNeighborhood.name')
      .addGroupBy('secondaryCity.name')
      .addGroupBy('secondaryCityNeighborhood.name');

    searchSubQueryBuilder.select([
      'meetingRoom.id as id',
      'meetingRoom.name as title',
      'meetingRoom.about as description',
      'meetingRoom.gallery as gallery',
      'meetingRoom.capacity as number_of_guests',
    ]);

    searchSubQueryBuilder.addSelect(
      `json_build_object(
          'city', "primaryCity"."name",
          'neighborhood', "primaryCityNeighborhood"."name"
        )
     `,
      'primary_location',
    );

    searchSubQueryBuilder.addSelect(
      `json_build_object(
          'city', "secondaryCity"."name",
          'neighborhood', "secondaryCityNeighborhood"."name"
        )
     `,
      'secondary_location',
    );

    searchSubQueryBuilder.addSelect(
      `json_agg(
          json_build_object(
            'reservationType', "pricingPlan"."reservationType",
            'type', "pricingPlan"."type",
            'currency', "pricingPlan"."currency",
            'amount', "pricingPlan"."amount",
            'estimatedAmount', "pricingPlan"."estimatedAmount"
          )
        )
      `,
      'pricing_plans',
    );

    return searchSubQueryBuilder;
  }

  async search(searchInput: MeetingRoomsSearchInput): Promise<{
    totalCount: number;
    priceRange: { min: number; max: number };
    meetingRooms: MeetingRoomsSearchOutput[];
  }> {
    const searchSubQueryBuilder = this.initSearchQueryBuilder(searchInput);
    const [searchSubQuery, searchParameters] =
      searchSubQueryBuilder.getQueryAndParameters();

    const pageSize = Number.isNaN(searchInput.pagination?.pageSize)
      ? 10
      : searchInput.pagination!.pageSize;
    const pageNumber = Number.isNaN(searchInput.pagination?.pageNumber)
      ? 0
      : searchInput.pagination!.pageNumber;
    const offsetValue = pageSize * pageNumber;

    const rootQuery = `
      SELECT 
        subquery.*,
        COUNT(*) OVER() AS total_count,
        json_build_object(
          'min', MIN(min_pricing_plan_amount) OVER(),
          'max', MAX(max_pricing_plan_amount) OVER()
        ) AS price_range
      FROM 
        (${searchSubQuery}) AS subquery
        LEFT JOIN LATERAL (
          SELECT 
              MIN((pricingPlan->>'estimatedAmount')::numeric) AS min_pricing_plan_amount,
              MAX((pricingPlan->>'estimatedAmount')::numeric) AS max_pricing_plan_amount
          FROM 
              json_array_elements(subquery."pricing_plans"::json) AS pricingPlan
        ) AS minPricingPlans ON true
      LIMIT ${pageSize}
      OFFSET ${offsetValue}
    `;

    let totalCount = 0;
    let priceRange = { min: 0, max: 0 };
    let meetingRoomsSearchResponse: MeetingRoomsSearchOutput[] = [];

    const runner = this.dataSource.createQueryRunner();
    try {
      await runner.connect();
      const records: any[] = await runner.query(rootQuery, searchParameters);

      totalCount = records.length
        ? Number.parseInt(records[0]['total_count'])
        : totalCount;
      priceRange = records.length
        ? (records[0]['price_range'] as { min: number; max: number })
        : priceRange;

      meetingRoomsSearchResponse = records.map((record) => {
        return {
          id: record.id,
          title: record.title,
          description: record.description,
          gallery: record.gallery,
          primaryLocation: record.primary_location,
          secondaryLocation: record.secondary_location,
          isFavouirte: false,
          numberOfGuests: record.number_of_guests,
          pricingPlans: record.pricing_plans,
        };
      });
    } catch (e) {
      console.log(e);
      throw e;
    } finally {
      runner.release();
    }
    return {
      totalCount,
      priceRange,
      meetingRooms: meetingRoomsSearchResponse,
    };
  }
}
