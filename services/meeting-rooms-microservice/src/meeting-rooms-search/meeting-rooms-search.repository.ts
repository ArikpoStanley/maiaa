import { InjectRepository } from '@nestjs/typeorm';
import {
  FilterCategory,
  FilterCategoryValues,
  FilterPricingValue,
} from './http/dto/meeting-room-search.request.dto';
import {
  MeetingRoomsSearchInput,
  MeetingRoomsSearchRepository,
} from './meeting-rooms-search.repository.interface';
import { Injectable } from '@nestjs/common';
import { MeetingRoom } from '../meeting-rooms/meeting-rooms.model';
import { QueryBuilder, Repository, SelectQueryBuilder } from 'typeorm';
import { ReservationType } from 'src/pricing/reservation-type.enum';
import { PricingPlanType } from 'src/pricing/pricing-plan/pricing-plan-type.enum';

@Injectable()
export class TypeORMMeetingRoomsSearchRepository
  implements MeetingRoomsSearchRepository
{
  constructor(
    @InjectRepository(MeetingRoom)
    private repository: Repository<MeetingRoom>,
  ) {}

  private filterByPricingPlan(
    qb: SelectQueryBuilder<MeetingRoom>,
    filterInput?: FilterPricingValue,
  ): SelectQueryBuilder<MeetingRoom> {
    let isFullDay = true;
    let isHalfDay = true;
    let isPerPerson = true;
    let isPerMeetingRoom = true;

    if (!filterInput) {
      qb.leftJoin('meetingRoom.pricingPlans', 'pricingPlan');
      return qb;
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
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType',
          {
            pricingType: PricingPlanType.PER_PERSON,
            reservationType: ReservationType.FULL_DAY,
          },
        );
      } else if (justPerMeetingRoom) {
        // justFullDay == true && justHalfDay == false && justPerPerson == false && justPerMeetingRoom = true

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType',
          {
            pricingType: PricingPlanType.PEER_MEETING_ROOM,
            reservationType: ReservationType.FULL_DAY,
          },
        );
      } else {
        // justFullDay == true && justHalfDay == false && justPerPerson == false && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.reservationType = :reservationType',
          {
            reservationType: ReservationType.FULL_DAY,
          },
        );
      }
    } else if (justHalfDay) {
      if (justPerPerson) {
        // justFullDay == false && justHalfDay == true && justPerPerson == true && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType',
          {
            pricingType: PricingPlanType.PER_PERSON,
            reservationType: ReservationType.HALF_DAY,
          },
        );
      } else if (justPerMeetingRoom) {
        // justFullDay == false && justHalfDay == true && justPerPerson == false && justPerMeetingRoom = true

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType AND pricingPlan.reservationType = :reservationType',
          {
            pricingType: PricingPlanType.PEER_MEETING_ROOM,
            reservationType: ReservationType.HALF_DAY,
          },
        );
      } else {
        // justFullDay == false && justHalfDay == true && justPerPerson == false && justPerMeetingRoom = false

        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.reservationType = :reservationType',
          {
            reservationType: ReservationType.HALF_DAY,
          },
        );
      }
    } else {
      if (justPerPerson) {
        // justFullDay == true && justHalfDay == true && justPerPerson == true && justPerMeetingRoom = false
        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType',
          { pricingType: PricingPlanType.PER_PERSON },
        );
      } else if (justPerMeetingRoom) {
        // justFullDay == true && justHalfDay == true && justPerPerson == false && justPerMeetingRoom = true
        qb.innerJoin(
          'meetingRoom.pricingPlans',
          'pricingPlan',
          'pricingPlan.type = :pricingType',
          { pricingType: PricingPlanType.PEER_MEETING_ROOM },
        );
      } else {
        // justFullDay == true && justHalfDay == true && justPerPerson == true && justPerMeetingRoom = true
        qb.leftJoin('meetingRoom.pricingPlans', 'pricingPlan');
      }
    }

    return qb;
  }

  private filter(
    filterInput: Record<FilterCategory, FilterCategoryValues>,
    qb: SelectQueryBuilder<MeetingRoom>,
  ): SelectQueryBuilder<MeetingRoom> {
    if (filterInput.cancellationPolicy) {
      qb.innerJoin(
        'meetingRoom.cancellationPolicy',
        'cancellationPolicy',
        'cancellationPolicy.name = :cancellationPolicyName',
        { cancellationPolicyName: filterInput.cancellationPolicy },
      );
    }

    if (filterInput.styles) {
      qb.where('meetingRoom.styles && ARRAY[:...styles]::text[]', {
        styles: filterInput.styles,
      });
    }

    if (filterInput.eventTypes) {
      qb.where('meetingRoom.eventTypes && ARRAY[:...eventTypes]::text[]', {
        eventTypes: filterInput.eventTypes,
      });
    }

    if (filterInput.accesibilityAndCertifications) {
      qb.where(
        `meetingRoom.accessibiltyAndCertifications @> :accessibilityAndCertificationsNames::json`,
        {
          accessibilityAndCertificationsNames: JSON.stringify(
            (filterInput.accesibilityAndCertifications as string[]).map(
              (name) => ({ name }),
            ),
          ),
        },
      );
    }

    if (filterInput.amenities) {
      qb.where(`meetingRoom.amenities @> :amenitiesNames::json`, {
        amenitiesNames: JSON.stringify(
          (filterInput.amenities as string[]).map((name) => ({ name })),
        ),
      });
    }

    if (filterInput.venueOfferings) {
      qb.where(`meetingRoom.venueOfferings @> :venueOfferingsNames::json`, {
        venueOfferingsNames: JSON.stringify(
          (filterInput.venueOfferings as string[]).map((name) => ({ name })),
        ),
      });
    }

    qb = this.filterByPricingPlan(
      qb,
      filterInput.pricing as FilterPricingValue,
    );

    return qb;
  }

  search(searchInput: MeetingRoomsSearchInput) {
    let qb = this.repository.createQueryBuilder('meetingRoom');

    if (searchInput.numberOfGuests) {
      qb.where('meetingRoom.capacity = :numberOfGuests', {
        numberOfGuests: searchInput.numberOfGuests,
      });
    }

    if (searchInput.locationIds) {
      qb.where(
        '(meetingRoom.primaryLocation IN (:...locationIds) OR meetingRoom.secondaryLocation IN (:...locationIds))',
        {
          locationIds: searchInput.locationIds,
        },
      );
    }
    qb.leftJoin('meetingRoom.primaryLocation', 'location');

    // TODO: date is not important for now since we don't have reservations so all meeting rooms are avaiable by date
    if (searchInput.date) {
    }

    if (searchInput.filter) {
      this.filter(searchInput.filter, qb);
    }

    qb.select([
      'meetingRoom.id',
      'meetingRoom.name as title',
      'meetingRoom.about as desription',
      'meetingRoom.gallery',
      'meetingRoom.primaryLocation as location', // TODO: this is no good for sure
      'meetingRoom.capacity as numberOfGuests',
      'pricingPlan as pricingPlans', // woudl like to group by meeting room so different rows with same meeting room but different pricing plan become one..
      // it would be easier if this is one entity but it will have json structure...
    ]);

    qb.limit(searchInput.pagination?.pageSize);
    qb.offset(searchInput.pagination?.pageNumber);

    return qb.getManyAndCount() as any;
  }
}
