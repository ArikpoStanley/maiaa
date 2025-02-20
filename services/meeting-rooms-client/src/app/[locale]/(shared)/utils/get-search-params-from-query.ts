import { SearchParams } from '@/app/[locale]/browse/types/search-params';

export const getSearchParamsFromQuery = (
  searchParams: URLSearchParams,
  currency: string = 'DKK'
): SearchParams | undefined => {
  const getParamAsArray = (key: string): string[] | undefined => {
    const value = searchParams.get(key);
    return value ? value.split(',') : undefined;
  };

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
    amenities: getParamAsArray('amenities'),
    eventTypes: getParamAsArray('eventTypes'),
    venueOfferings: getParamAsArray('venueOfferings'),
    styles: getParamAsArray('styles'),
    accessibilityAndCertifications: getParamAsArray('accessibilityAndCertifications'),
    cancellationPolicies: getParamAsArray('cancellationPolicies')
  };
};
