import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { MeetingRoomsSearchRequestDTO } from '@/data/dtos/search-meeting-rooms-request';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { isNil, omitBy } from 'lodash-es';

export const mapSearchParamsToRequestBody = (searchParams: SearchParams): MeetingRoomsSearchRequestDTO | undefined => {
  const request: MeetingRoomsSearchRequestDTO = {
    numberOfGuests: searchParams.numberOfGuests ? Number(searchParams.numberOfGuests) : undefined,
    date: searchParams.date,
    filter: {
      cancellationPolicy: searchParams.cancellationPolicies?.split(','),
      accesibilityAndCertifications: searchParams.accessibilityAndCertifications?.split(','),
      styles: searchParams.styles?.split(','),
      venueOfferings: searchParams.venueOfferings?.split(','),
      eventTypes: searchParams.eventTypes?.split(','),
      amenities: searchParams.amenities?.split(',')
    },
    pagination: {
      pageNumber: searchParams.pageNumber ?? 0,
      pageSize: 9
    }
  };

  if (searchParams.country && (searchParams.city || searchParams.neighbourhood)) {
    request.location = {
      city: searchParams.city,
      country: searchParams.country,
      neighborhood: searchParams.neighbourhood
    };
  }

  if (searchParams.minimumPrice && searchParams.maximumPrice) {
    request.filter = {
      ...request.filter,
      pricing: {
        isFullDay: searchParams.length === VenueLengthEnum.FullDay,
        min: Number(searchParams.minimumPrice),
        max: Number(searchParams.maximumPrice),
        currency: 'DKK'
      }
    };
  }

  return omitBy(request, isNil);
};
