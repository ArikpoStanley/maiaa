import { InjectRepository } from '@nestjs/typeorm';
import { FilterPricingValue } from './http/dto/meeting-room-search.request.dto';
import {
  MeetingRoomsSearchInput,
  MeetingRoomsSearchOutput,
  MeetingRoomsSearchRepository,
  PriceDistributionItem,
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
        'cancellationPolicy.name IN (:...cancellationPolicyNames)',
        {
          cancellationPolicyNames: Array.isArray(
            filterInput?.cancellationPolicy,
          )
            ? filterInput.cancellationPolicy
            : [filterInput.cancellationPolicy],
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

  // we are removing meeting rooms from result set if they have
  // bookingRequestItem with full-day reservation for that day
  // or if there are 2 bookingRequestItem with half-day reserervations for that day
  private searchByDate(
    qb: SelectQueryBuilder<MeetingRoom>,
    date?: string,
  ): { qb: SelectQueryBuilder<MeetingRoom> } {
    if (date) {
      qb.andWhere(
        `meetingRoom.id NOT IN (
      WITH booking_requests_with_full_day_or_two_half_day_booking_request_items_for_day AS (
        SELECT
          DISTINCT br.id,
          br."meetingRoomId" as meetingRoomId,
          COUNT(*) FILTER (WHERE bri."pricingPlan" ->> 'reservationType' = 'half-day') AS half_day_booking_request_items_count,
          COUNT(*) FILTER (WHERE bri."pricingPlan" ->> 'reservationType' = 'full-day') AS full_day_booking_request_items_count
        FROM booking_request br
        INNER JOIN booking_request_item bri ON br.id = bri."bookingRequestId"
        WHERE bri."startDateAndTime"::date = :startDate::date
          AND br."status" NOT IN (
            'waiting_for_vendor_approval',
            'waiting_for_payment',
            'canceled_by_vendor',
            'canceled_by_user',
            'canceled_by_platform'
          )
        GROUP BY br."id",  br."meetingRoomId"
      ),
      meeting_room_ids_to_exclude AS (
        SELECT meetingRoomId
        FROM booking_requests_with_full_day_or_two_half_day_booking_request_items_for_day
        WHERE full_day_booking_request_items_count > 0
          OR (full_day_booking_request_items_count = 0 AND half_day_booking_request_items_count > 1)
      )

      SELECT meetingRoomId
      FROM meeting_room_ids_to_exclude e
    )`,
        { startDate: date },
      );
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
      searchSubQueryBuilder.andWhere(`meetingRoom.hostId = :hostId`, {
        hostId: searchInput.hostId,
      });
    }

    ({ qb: searchSubQueryBuilder } = this.searchByLocation(
      searchSubQueryBuilder,
      searchInput.location,
    ));

    ({ qb: searchSubQueryBuilder } = this.searchByDate(
      searchSubQueryBuilder,
      searchInput.date,
    ));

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
    priceDistribution: PriceDistributionItem[];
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
        ) AS price_range,
        min_pricing_plan_amount,
        max_pricing_plan_amount
      FROM 
        (${searchSubQuery}) AS subquery
        LEFT JOIN LATERAL (
          SELECT 
              MIN((pricingPlan->>'estimatedAmount')::numeric) AS min_pricing_plan_amount,
              MAX((pricingPlan->>'estimatedAmount')::numeric) AS max_pricing_plan_amount
          FROM 
              json_array_elements(subquery."pricing_plans"::json) AS pricingPlan
        ) AS minPricingPlans ON true
    `;

    const rootQueryCTEName = 'root_query';

    // priceDistributionQuery depends on CTE created from rootQuery so it need to be after rootQueryCTE in finalQuery
    const priceDistributionQuery = `
      WITH PriceRange AS (
        SELECT
            (price_range->>'min')::numeric AS min_price,
            (price_range->>'max')::numeric AS max_price,
            ((price_range->>'max')::numeric - (price_range->>'min')::numeric) AS price_diff
        FROM ${rootQueryCTEName}
        LIMIT 1
      ),
      BucketCount AS (
        SELECT
          price_diff,
          CASE
            WHEN price_diff < 11 THEN 10
            WHEN price_diff < 21 THEN 20
            WHEN price_diff < 31 THEN 30
            WHEN price_diff < 41 THEN 40
            WHEN price_diff < 51 THEN 50
            WHEN price_diff < 61 THEN 60
            ELSE 70
          END AS num_buckets
        FROM PriceRange
      ),
      BucketParams AS (
        SELECT
          pr.min_price,
          pr.max_price,
          bc.num_buckets,
          (pr.max_price - pr.min_price) / bc.num_buckets::FLOAT AS bucket_size
        FROM
          PriceRange pr, BucketCount bc
      ),
      Buckets AS (
        SELECT
          bp.min_price + bp.bucket_size * gs AS bucket_start,
          CASE
            WHEN gs = bp.num_buckets - 1
              THEN bp.min_price + bp.bucket_size * (gs + 1) + 1  -- last bucket upper bound +1 so we can include list meeting room even when rounding
            ELSE bp.min_price + bp.bucket_size * (gs + 1)
          END AS bucket_end
        FROM 
          BucketParams bp,
          generate_series(0, bp.num_buckets - 1) AS gs
      )
      SELECT
        CONCAT(FLOOR(bucket_start), '-', FLOOR(bucket_end)) AS price_bucket,
        COUNT(rq.max_pricing_plan_amount) AS meeting_room_count
      FROM 
        Buckets 
        LEFT JOIN ${rootQueryCTEName} rq
          ON rq.max_pricing_plan_amount >= Buckets.bucket_start 
          AND rq.max_pricing_plan_amount < Buckets.bucket_end
      GROUP BY
        price_bucket,
        bucket_start
      ORDER BY
        bucket_start
    `;

    const finalQuery = `
      WITH ${rootQueryCTEName} AS (
        ${rootQuery}  
      ),
      price_distribution AS (
        ${priceDistributionQuery}
      )
      SELECT
      (
        SELECT 
          json_agg(
            to_jsonb(sub) 
              - 'price_range' 
              - 'total_count' 
              - 'max_pricing_plan_amount' 
              - 'min_pricing_plan_amount'
          )
        FROM (
          SELECT * FROM ${rootQueryCTEName}
          LIMIT ${pageSize} OFFSET ${offsetValue}
        ) AS sub
      ) AS meeting_rooms,
      (
        SELECT json_agg(pd)
        FROM price_distribution pd
      ) AS price_distribution,
      (
        SELECT rq.price_range
        FROM ${rootQueryCTEName} rq
        LIMIT 1
        OFFSET 0
      ) AS price_range,
      (
        SELECT rq.total_count
        FROM ${rootQueryCTEName} rq
        LIMIT 1
        OFFSET 0
      ) AS total_count
    `;

    let totalCount = 0;
    let priceRange = { min: 0, max: 0 };
    let meetingRoomsSearchResponse: MeetingRoomsSearchOutput[] = [];
    let priceDistribution: PriceDistributionItem[] = [];

    const runner = this.dataSource.createQueryRunner();
    try {
      await runner.connect();
      const records: any[] = await runner.query(finalQuery, searchParameters);

      totalCount =
        records.length && records[0]['total_count']
          ? Number.parseInt(records[0]['total_count'])
          : totalCount;
      priceRange =
        records.length && records[0]['price_range']
          ? (records[0]['price_range'] as { min: number; max: number })
          : priceRange;

      meetingRoomsSearchResponse =
        records.length && records[0]['meeting_rooms']
          ? records[0]['meeting_rooms'].map((record) => {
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
            })
          : [];

      priceDistribution =
        records.length && records[0]['price_distribution']
          ? records[0]['price_distribution']
          : [];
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
      priceDistribution,
    };
  }
}
