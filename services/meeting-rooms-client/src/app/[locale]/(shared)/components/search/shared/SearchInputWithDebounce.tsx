import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { getWhereValue } from '@/app/[locale]/(shared)/components/search/utils/where';
import React, { ChangeEvent, useContext, useEffect, useRef } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { useIsTablet } from '@/app/[locale]/(shared)/hooks/useIsTablet';
import { usePathname } from 'next/navigation';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { useDebounce } from '@/app/[locale]/(shared)/hooks/useDebounce';
import { fetchLocations } from '@/app/[locale]/(shared)/actions/actions';
import { mapAvailableLocationsToLocationType } from '@/app/[locale]/(shared)/components/search/utils/map-available-locations-to-location-type';

export const SearchInputWithDebounce = () => {
  const { t } = useTranslation();
  const isTablet = useIsTablet();
  const isBrowsePage = usePathname().includes('browse');
  const {
    location,
    searchLocationInput,
    activeColumn,
    setAvailableCities,
    setAvailableNeighborhoods,
    setSearchLocationInput,
    setLocation,
    setActiveColumn
  } = useContext(SearchContext);
  const hasValue = searchLocationInput.length > 0 || location;
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedSearchTerm = useDebounce(searchLocationInput, 300);

  const placeholder = isTablet && isBrowsePage ? t('common:search.titleBrowse') : t('common:search.title');

  const inputStyle = classNames(
    'block border-0 w-full ellipsis text-left text-body-md outline-none ring-0 focus:border-transparent focus:ring-0 p-0 text-ellipsis',
    {
      'cursor-pointer': activeColumn !== SearchColumnsEnum.Where,
      'placeholder-disabled': !hasValue && activeColumn === SearchColumnsEnum.Where,
      'text-strong': hasValue
    }
  );

  useEffect(() => {
    const fetchLocation = async () => {
      if (debouncedSearchTerm.length > 1) {
        const results = await fetchLocations(debouncedSearchTerm);
        if (results) {
          const { availableCities, availableNeighborhoods } = mapAvailableLocationsToLocationType(results);
          setAvailableCities(availableCities);
          setAvailableNeighborhoods(availableNeighborhoods);
        }
      }
    };
    void fetchLocation();
  }, [debouncedSearchTerm]);

  const filterInput = (event: ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = event.target.value.replace(/[^\x20-\x7E]/g, '');

    if (inputRef.current) {
      inputRef.current.value = sanitizedValue;
    }

    setSearchLocationInput(sanitizedValue);
    if (!sanitizedValue) {
      setAvailableNeighborhoods([]);
      setAvailableCities([]);
      setLocation(undefined);
    }
  };

  return (
    <input
      className={inputStyle}
      ref={inputRef}
      type="text"
      autoComplete="off"
      onFocus={() => setActiveColumn(SearchColumnsEnum.Where)}
      placeholder={placeholder}
      value={getWhereValue(searchLocationInput, location)}
      onChange={filterInput}
    />
  );
};
