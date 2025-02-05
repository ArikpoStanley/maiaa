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
import { LocationService } from 'src/geo/location/location.service';
import { Pagination } from 'src/interfaces/pagination';

@Injectable()
export class MeetingRoomsSearchService {
  constructor(
    @Inject(MEETING_ROOMS_SEARCH_REPOSITORY)
    private meetingRoomsSearchRepository: MeetingRoomsSearchRepository,
    private locationService: LocationService,
  ) {}

  private getPagination(paginationInput?: Pagination): Pagination {
    let pagination: Pagination = {
      pageNumber: 0,
      pageSize: 10,
    };
    if (paginationInput) {
      pagination.pageNumber = (paginationInput?.pageNumber ?? 0) + 1;
      pagination.pageSize = paginationInput?.pageSize ?? pagination.pageSize;
    }
    return pagination;
  }

  // TODO: should be fetched from external API in the future
  moneyConversionMap = {
    'EUR-DDK': 1.2,
    'DDK-EUR': 0.9,
  };

  private convertToUserSelectedCurrency(
    amount: number,
    currency: string,
    filterCurrency: string,
  ): number {
    if (currency === filterCurrency) {
      return amount;
    }
    return amount * this.moneyConversionMap[`${currency}-${filterCurrency}`];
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

  //TODO: implement validation of DTO input
  async search(
    searchInput: MeetingRoomsSearchRequestDTO,
  ): Promise<MeetingRoomsSearchResponseDTO> {
    let locationIds: any[] | undefined = undefined;
    if (searchInput.location) {
      const locations =
        await this.locationService.findManyByCityAndNeighborhood(
          searchInput.location,
        );
      if (locations) {
        locationIds = locations.map((location) => location.id);
      }
    }

    const pagination = this.getPagination(searchInput.pagination);
    let [meetingRooms, totalCount] =
      await this.meetingRoomsSearchRepository.search({
        locationIds,
        date: searchInput.date,
        numberOfGuests: searchInput.numberOfGuests,
        pagination,
      });

    const pricingFilter = searchInput.fitler?.get(
      'pricing',
    ) as unknown as FilterPricingValue;
    if (pricingFilter) {
      meetingRooms = this.filterByPrice(meetingRooms, pricingFilter);
    }

    const retVal: MeetingRoomsSearchResponseDTO = {
      meetingRooms,
      // TODO: how to calculate this????
      // If the total count is smaller than the pageSize, then it's easy to find the min/max price.
      // If the total count is greater than the pageSize and the max/min price is given, it's still easy.
      // If the total count is greater than the pageSize and the min/max price is not given, then it becomes a problem...
      priceRange: {
        min: pricingFilter ? pricingFilter.min : 0,
        max: pricingFilter ? pricingFilter.max : 0,
      },
      pagination: {
        pageNumber: pagination.pageNumber,
        pageSize: pagination.pageSize,
        hasNext: totalCount > pagination.pageNumber * pagination.pageSize,
      },
    };

    return retVal;
  }
}
