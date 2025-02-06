import { Inject, Injectable } from '@nestjs/common';
import {
  FilterPricingValue,
  MeetingRoomsSearchRequestDTO,
} from './http/dto/meeting-room-search.request.dto';
import { MeetingRoomsSearchResponseDTO } from './http/dto/meeting-rooms-search.response.dto';
import {
  MeetingRoomsSearchOutput,
  MeetingRoomsSearchRepository,
} from './meeting-rooms-search.repository.interface';
import { MEETING_ROOMS_SEARCH_REPOSITORY } from './meeting-roooms-search.constants';
import { Pagination } from '../interfaces/pagination';

@Injectable()
export class MeetingRoomsSearchService {
  constructor(
    @Inject(MEETING_ROOMS_SEARCH_REPOSITORY)
    private meetingRoomsSearchRepository: MeetingRoomsSearchRepository,
  ) {}

  private getPagination(paginationInput?: Pagination): Pagination {
    const pagination: Pagination = {
      pageNumber: 0,
      pageSize: 10,
    };
    if (paginationInput) {
      pagination.pageNumber =
        paginationInput?.pageNumber ?? pagination.pageNumber;
      pagination.pageSize = paginationInput?.pageSize ?? pagination.pageSize;
    }
    return pagination;
  }

  // TODO: should be fetched from external API in the future
  moneyConversionMap = {
    'EUR-DKK': 1.2,
    'DKK-EUR': 0.9,
  };

  private convertToUserSelectedCurrency(
    amount: number,
    currency: string,
    filterCurrency: string,
  ): number {
    if (currency === filterCurrency) {
      return amount;
    }
    const conversionRate =
      this.moneyConversionMap[`${currency}-${filterCurrency}`] ?? 1;
    return amount * conversionRate;
  }

  private filterByPrice(
    meetingRooms: MeetingRoomsSearchOutput[],
    pricingFilter: FilterPricingValue,
  ): MeetingRoomsSearchOutput[] {
    const filteredMeetingRooms = meetingRooms.filter((meetingRoom) => {
      const prices = meetingRoom.pricingPlans.map((pricingPlan) =>
        this.convertToUserSelectedCurrency(
          pricingPlan.amount,
          pricingPlan.currency,
          pricingFilter.currency,
        ),
      );
      const minimumPriceOfMeetingRoom = Math.min(...prices);
      const maxPriceOfMeetingRoom = Math.max(...prices);

      return (
        minimumPriceOfMeetingRoom >= pricingFilter.min &&
        maxPriceOfMeetingRoom <= pricingFilter.max
      );
    });

    return filteredMeetingRooms;
  }

  private hasNextPage(
    totalCount: number,
    pagination: Pagination,
    meetingRooms: MeetingRoomsSearchOutput[],
    pricingFilter?: FilterPricingValue,
  ) {
    if (!pricingFilter || totalCount === meetingRooms.length) {
      return totalCount > (pagination.pageNumber + 1) * pagination.pageSize;
    } else {
      // there was price filtering which removed some meeting rooms and I don't know if there is more values
      // pricing logic also need to be SQL...
      //  but how I will do currency conversions then...
      // I need to pass currencyRation map to SQL function which will find do that AAAAAAA
      // this
      return true; // if next request has empty reponse it means it doesn't have (this is hack..)
    }
  }

  async search(
    searchInput: MeetingRoomsSearchRequestDTO,
  ): Promise<MeetingRoomsSearchResponseDTO> {
    const pagination = this.getPagination(searchInput.pagination);

    let { meetingRooms, priceRange, totalCount } =
      await this.meetingRoomsSearchRepository.search({
        location: searchInput.location,
        numberOfGuests: searchInput.numberOfGuests,
        date: searchInput.date,
        filter: searchInput.filter,
        pagination,
      });

    const pricingFilter = searchInput.filter
      ?.pricing as unknown as FilterPricingValue;
    if (pricingFilter) {
      meetingRooms = this.filterByPrice(meetingRooms, pricingFilter);
    }

    const retVal: MeetingRoomsSearchResponseDTO = {
      meetingRooms,
      priceRange: {
        min: pricingFilter ? pricingFilter.min : priceRange.min,
        max: pricingFilter ? pricingFilter.max : priceRange.max,
      },
      pagination: {
        pageNumber: pagination.pageNumber,
        pageSize: pagination.pageSize,
        hasNext: this.hasNextPage(
          totalCount,
          pagination,
          meetingRooms,
          pricingFilter,
        ),
      },
    };

    return retVal;
  }
}
