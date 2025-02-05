import { Pagination } from '../interfaces/pagination';
import {
  FilterCategory,
  FilterCategoryValues,
} from './http/dto/meeting-room-search.request.dto';
import { MeetingRoomsSearchRoomResponseDTO } from './http/dto/meeting-rooms-search.response.dto';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';

export interface MeetingRoomsSearchInput {
  locationIds?: string[];
  numberOfGuests?: number; //TODO: for this field we need index
  date?: string;
  filter?: Record<FilterCategory, FilterCategoryValues>;
  pagination?: Pagination;
}

export interface MeetingRoomsSearchOutput
  extends MeetingRoomsSearchRoomResponseDTO {
  pricingPlans: PricingPlan[];
}

export interface MeetingRoomsSearchRepository {
  search(
    searchInput: MeetingRoomsSearchInput,
  ): Promise<[MeetingRoomsSearchOutput[], number]>;
}
