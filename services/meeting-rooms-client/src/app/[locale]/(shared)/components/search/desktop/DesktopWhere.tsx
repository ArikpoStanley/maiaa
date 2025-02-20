import React, { ChangeEvent, useContext, useRef } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { LocationInput } from '@/app/[locale]/(shared)/components/search/shared/LocationInput';
import { LOCATION_RESULTS } from '@/_mocks/location_results_mock';
import { getWhereValue } from '@/app/[locale]/(shared)/components/search/utils/where';
import { useIsTablet } from '@/app/[locale]/(shared)/hooks/useIsTablet';
import { usePathname } from 'next/navigation';

export const DesktopWhere = () => {
  const { location, searchLocationInput, setSearchLocationInput, setLocation, activeColumn, setActiveColumn } =
    useContext(SearchContext);
  const { t } = useTranslation();
  const isTablet = useIsTablet();
  const inputRef = useRef<HTMLInputElement>(null);
  const hasValue = searchLocationInput.length > 0 || location;

  const isBrowsePage = usePathname().includes('browse');

  const inputStyle = classNames(
    'block border-0 w-full ellipsis text-left text-body-md outline-none ring-0 focus:border-transparent focus:ring-0 p-0 text-ellipsis',
    {
      'cursor-pointer': activeColumn !== SearchColumnsEnum.Where,
      'placeholder-disabled': !hasValue && activeColumn === SearchColumnsEnum.Where,
      'text-strong': hasValue
    }
  );

  const filterInput = (event: ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = event.target.value.replace(/[^\x20-\x7E]/g, '');

    if (inputRef.current) {
      inputRef.current.value = sanitizedValue;
    }

    setSearchLocationInput(sanitizedValue);
    if (!sanitizedValue) {
      setLocation(undefined);
    }
  };

  const placeholder = isTablet && isBrowsePage ? t('common:search.titleBrowse') : t('common:search.title');
  const top = isBrowsePage ? '47px' : '52px';

  return (
    <div className="relative w-full">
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

      {activeColumn === SearchColumnsEnum.Where && (searchLocationInput.length > 0 || location) && (
        <div
          className={`absolute shadow-search w-[318px] rounded-xl left-[-24px] ${isBrowsePage ? 'border' : ''}`}
          style={{ top: top }}
        >
          <LocationInput cities={LOCATION_RESULTS.cities} neighbourhoods={LOCATION_RESULTS.neighborhoods} />
        </div>
      )}
    </div>
  );
};
