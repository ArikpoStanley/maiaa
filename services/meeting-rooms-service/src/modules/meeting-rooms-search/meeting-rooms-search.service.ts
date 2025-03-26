import { Inject, Injectable } from '@nestjs/common';
import {
  FilterPricingValue,
  MeetingRoomsSearchRequestDTO,
} from './http/dto/meeting-room-search.request.dto';
import { MeetingRoomsSearchResponseDTO } from './http/dto/meeting-rooms-search.response.dto';
import { MeetingRoomsSearchRepository } from './meeting-rooms-search.repository.interface';
import { MEETING_ROOMS_SEARCH_REPOSITORY } from './meeting-roooms-search.constants';
import { Pagination } from '../../interfaces/pagination';
import { EXCHANGE_RATE_API } from '../exchange-rates-api/exchange-rates.api.constants';
import { ExchangeRateApiInterface } from '../exchange-rates-api/exchange-rates.api.interface';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MeetingRoomsSearchService {
  private BASE_PLATFORM_CURRENCY: string;

  constructor(
    @Inject(MEETING_ROOMS_SEARCH_REPOSITORY)
    private meetingRoomsSearchRepository: MeetingRoomsSearchRepository,
    @Inject(EXCHANGE_RATE_API)
    private exchangeRateApi: ExchangeRateApiInterface,
    private configService: ConfigService,
  ) {
    this.BASE_PLATFORM_CURRENCY = this.configService.getOrThrow(
      'BASE_PLATFORM_CURRENCY',
    );
  }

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

  private hasNextPage(totalCount: number, pagination: Pagination) {
    return totalCount > (pagination.pageNumber + 1) * pagination.pageSize;
  }

  private async setPriceRangeInEUR(
    filter: MeetingRoomsSearchRequestDTO['filter'],
  ) {
    const minPrice = filter?.pricing?.min as number;
    const maxPrice = filter?.pricing?.max as number;
    const searchCurrency = filter?.pricing?.currency as string; // if min and max are set then currency also must be set

    if (minPrice) {
      filter!.pricing.min = await this.exchangeRateApi.convert(
        searchCurrency,
        this.BASE_PLATFORM_CURRENCY,
        minPrice,
      );
    }

    if (maxPrice) {
      filter!.pricing.max = await this.exchangeRateApi.convert(
        searchCurrency,
        this.BASE_PLATFORM_CURRENCY,
        maxPrice,
      );
    }
  }

  private async getPriceRange(
    queryResultValues: { min: number; max: number },
    filterValues?: FilterPricingValue,
  ) {
    const min = queryResultValues.min ?? filterValues?.min ?? 0;
    const max = queryResultValues.max ?? filterValues?.max ?? 0;
    const searchCurrency =
      filterValues?.currency ?? this.BASE_PLATFORM_CURRENCY;

    return {
      min: Math.round(
        await this.exchangeRateApi.convert(
          this.BASE_PLATFORM_CURRENCY,
          searchCurrency,
          min,
        ),
      ),
      max: Math.round(
        await this.exchangeRateApi.convert(
          this.BASE_PLATFORM_CURRENCY,
          searchCurrency,
          max,
        ),
      ),
    };
  }

  async search(
    searchInput: MeetingRoomsSearchRequestDTO,
  ): Promise<MeetingRoomsSearchResponseDTO> {
    const pagination = this.getPagination(searchInput.pagination);

    await this.setPriceRangeInEUR(searchInput.filter); // so we can search by estimatedAmount if min/max are specified

    const { meetingRooms, priceRange, totalCount } =
      await this.meetingRoomsSearchRepository.search({
        hostId: searchInput.hostId,
        location: searchInput.location,
        numberOfGuests: searchInput.numberOfGuests,
        date: searchInput.date,
        filter: searchInput.filter,
        pagination,
      });

    const retVal: MeetingRoomsSearchResponseDTO = {
      meetingRooms,
      priceRange: await this.getPriceRange(
        priceRange,
        searchInput.filter?.pricing,
      ),
      totalCount: totalCount,
      pagination: {
        pageNumber: pagination.pageNumber,
        pageSize: pagination.pageSize,
        hasNext: this.hasNextPage(totalCount, pagination),
      },
    };

    return retVal;
  }
}
