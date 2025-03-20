import qs from 'query-string';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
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
    'length',
    'amenities',
    'eventTypes',
    'venueOfferings',
    'styles',
    'accessibilityAndCertifications',
    'cancellationPolicies'
  ];

  searchParamsPrimitives.forEach(filter => {
    const value = options[filter];
    if (value) {
      query[filter] = value.toString();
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
