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
      cancellationPolicy: searchParams.cancellationPolicies,
      accesibilityAndCertifications: searchParams.accessibilityAndCertifications,
      styles: searchParams.styles,
      venueOfferings: searchParams.venueOfferings,
      eventTypes: searchParams.eventTypes,
      amenities: searchParams.amenities,
      // pricing: {
      //   isFullDay: searchParams.length === VenueLengthEnum.FullDay,
      //   min: searchParams.minimumPrice ? Number(searchParams.minimumPrice) : undefined,
      //   max: searchParams.maximumPrice ? Number(searchParams.maximumPrice) : undefined,
      //   currency: 'DKK'
      // }
    },
    pagination: {
      pageNumber: 1, // TODO: set real page number
      pageSize: 10 // TODO: set real page size
    }
  };
  return omitBy(request, isNil);
};
