import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { MeetingRoomsSearchRequestDTO } from '@/data/dtos/search-meeting-rooms-request';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { isNil, omitBy } from 'lodash-es';

export const mapSearchParamsToRequestBody = (searchParams: SearchParams): MeetingRoomsSearchRequestDTO | undefined => {
  if (!searchParams.city || !searchParams.country) {
    return undefined;
  }
  const request = {
    location: {
      city: searchParams.city,
      country: searchParams.country,
      neighborhood: searchParams.neighbourhood
    },
    numberOfGuests: searchParams.numberOfGuests ? Number(searchParams.numberOfGuests) : undefined,
    date: searchParams.date,
    filter: {
      cancellationPolicy: searchParams.cancellationPolicies?.split(','),
      accesibilityAndCertifications: searchParams.accessibilityAndCertifications?.split(','),
      styles: searchParams.styles?.split(','),
      venueOfferings: searchParams.venueOfferings?.split(','),
      eventTypes: searchParams.eventTypes?.split(','),
      amenities: searchParams.amenities?.split(','),
      // pricing: {
      //   isFullDay: searchParams.length === VenueLengthEnum.FullDay,
      //   min: searchParams.minimumPrice ? Number(searchParams.minimumPrice) : undefined,
      //   max: searchParams.maximumPrice ? Number(searchParams.maximumPrice) : undefined,
      //   currency: 'DKK'
      // }
    },
    pagination: {
      pageNumber: searchParams.pageNumber ?? 0,
      pageSize: 9
    }
  };
  return omitBy(request, isNil);
};
