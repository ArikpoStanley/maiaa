import { Pagination } from '../../interfaces/pagination';
import { MeetingRoomsSearchRoomResponseDTO } from './http/dto/meeting-rooms-search.response.dto';
import { PricingPlan } from '../pricing/pricing-plan/pricing-plan.model';
import { MeetingRoomsSearchRequestDTO } from './http/dto/meeting-room-search.request.dto';

export interface MeetingRoomsSearchInput {
  hostId?: string;
  location: MeetingRoomsSearchRequestDTO['location'];
  numberOfGuests?: number; //TODO: for this field we need index
  date?: string;
  filter?: MeetingRoomsSearchRequestDTO['filter'];
  pagination?: Pagination;
}

export interface MeetingRoomsSearchOutput
  extends MeetingRoomsSearchRoomResponseDTO {
  pricingPlans: PricingPlan[];
}

export interface PriceDistributionItem {
  price_bucket: string;
  meeting_room_count: number;
}

export interface MeetingRoomsSearchRepository {
  search(searchInput: MeetingRoomsSearchInput): Promise<{
    totalCount: number;
    priceRange: { min: number; max: number };
    meetingRooms: MeetingRoomsSearchOutput[];
    priceDistribution: PriceDistributionItem[];
  }>;
}
