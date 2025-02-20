import qs from 'query-string';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';
import { VenuePricingEnum } from '@/app/[locale]/browse/enums/venue-pricing.enum';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';

export const makeSearchQueryWithFilters = (options: SearchParams) => {
  const query: Record<string, string> = {};

  const searchParamsPrimitives: (keyof SearchParams)[] = [
    'city',
    'neighbourhood',
    'country',
    'date',
    'numberOfGuests',
    'minimumPrice',
    'maximumPrice',
    'venuePricing',
    'length'
  ];

  searchParamsPrimitives.forEach(filter => {
    const value = options[filter];
    if (value) {
      query[filter] = value.toString();
    }
  });

  // covers amenities, eventTypes, venueOfferings, styles, accessibilityAndCertifications, cancellationPolicies
  Object.values(FilterSectionEnum).forEach(filter => {
    if (options[filter]) {
      query[filter] = options[filter].join(',');
    }
  });

  if (options.venuePricing === VenuePricingEnum.Any) {
    delete query.venuePricing;
  }

  if (options.length === VenueLengthEnum.Any) {
    delete query.length;
  }

  return qs.stringify(query);
};
