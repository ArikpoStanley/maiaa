import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { LocationInput } from '@/app/[locale]/(shared)/components/search/shared/LocationInput';
import { usePathname } from 'next/navigation';
import { SearchInputWithDebounce } from '@/app/[locale]/(shared)/components/search/shared/SearchInputWithDebounce';

export const DesktopWhere = () => {
  const { location, searchLocationInput, activeColumn, availableCities, availableNeighborhoods } =
    useContext(SearchContext);

  const isBrowsePage = usePathname().includes('browse');

  return (
    <div className="relative w-full">
      <SearchInputWithDebounce />

      {activeColumn === SearchColumnsEnum.Where && (searchLocationInput.length > 0 || location) && (
        <div className={`absolute left-[-24px] top-[52px]`}>
          <LocationInput
            cities={availableCities}
            neighbourhoods={availableNeighborhoods}
            className={isBrowsePage ? 'border absolute w-[318px]' : ''}
          />
        </div>
      )}
    </div>
  );
};
