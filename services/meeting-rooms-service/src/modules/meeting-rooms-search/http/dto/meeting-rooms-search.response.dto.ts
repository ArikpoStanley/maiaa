import { Pagination } from '../../../../interfaces/pagination';
import { Gallery } from '../../../meeting-rooms/gallery/gallery.interface';
import { PriceDistributionItem } from '../../meeting-rooms-search.repository.interface';

export interface MeetingRoomsSearchRoomResponseDTO {
  id: string;
  title: string;
  description: string;
  gallery: Gallery;
  primaryLocation: {
    city: string;
    neighborhood: string;
  };
  secondaryLocation: {
    city: string;
    neighborhood: string;
  };
  isFavouirte: boolean; // if not logged in it will be false
  numberOfGuests: number; // it will be upper value, since WIlliam said lower value is always 1
}

export interface MeetingRoomsSearchResponseDTO {
  meetingRooms: MeetingRoomsSearchRoomResponseDTO[];
  // this is priceRange for whole result set, not just this paged of whole result set
  priceRange: {
    min: number;
    max: number;
  };
  priceDistribution: PriceDistributionItem[];
  totalCount: number;
  pagination: Pagination;
}
