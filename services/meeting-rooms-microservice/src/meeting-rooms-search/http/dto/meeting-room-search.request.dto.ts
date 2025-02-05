import { Pagination } from '../../../interfaces/pagination';

export type FilterCategory =
  | 'cancellationPolicy'
  | 'accesibilityAndCertifications'
  | 'styles'
  | 'venueOfferings'
  | 'eventTypes'
  | 'amenities'
  | 'pricing';

// default values for boolean flags are true
export type FilterPricingValue = {
  isFullDay?: boolean;
  isHalfDay?: boolean;
  isPerPerson?: boolean;
  isPerMeetingRoom?: boolean;
  min: number;
  max: number;
  currency: string; // backend will accept any valid currency which is used in system
};

export type FilterCategoryValues = string[] | FilterPricingValue;

export interface MeetingRoomsSearchRequestDTO {
  location?: {
    city: string;
    country: string;
    neighborhood?: string;
  };
  numberOfGuests?: number;
  date?: string;
  fitler?: Map<FilterCategory, FilterCategoryValues[]>;
  pagination?: Pagination;
}
