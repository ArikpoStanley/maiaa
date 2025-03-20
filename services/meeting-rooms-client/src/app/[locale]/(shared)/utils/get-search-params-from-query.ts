import { SearchParams } from '@/app/[locale]/browse/types/search-params';

export const getSearchParamsFromQuery = (
  searchParams: URLSearchParams,
  currency: string = 'DKK'
): SearchParams | undefined => {

  const getParamsAsConstant = (key: string): string | undefined => {
    return searchParams.get(key) ?? undefined;
  };

  return {
    city: getParamsAsConstant('city'),
    country: getParamsAsConstant('country'),
    neighbourhood: getParamsAsConstant('neighbourhood'),
    date: getParamsAsConstant('date'),
    numberOfGuests: getParamsAsConstant('numberOfGuests'),
    minimumPrice: getParamsAsConstant('minimumPrice'),
    maximumPrice: getParamsAsConstant('maximumPrice'),
    venuePricing: getParamsAsConstant('venuePricing'),
    length: getParamsAsConstant('length'),
    amenities: getParamsAsConstant('amenities'),
    eventTypes: getParamsAsConstant('eventTypes'),
    venueOfferings: getParamsAsConstant('venueOfferings'),
    styles: getParamsAsConstant('styles'),
    accessibilityAndCertifications: getParamsAsConstant('accessibilityAndCertifications'),
    cancellationPolicies: getParamsAsConstant('cancellationPolicies')
  };
};
