'use client';

import { DesktopHowMany } from '@/app/[locale]/(shared)/components/search/desktop/DesktopHowMany';
import { DesktopWhen } from '@/app/[locale]/(shared)/components/search/desktop/DesktopWhen';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DesktopWhere } from '@/app/[locale]/(shared)/components/search/desktop/DesktopWhere';
import { useContext, useRef } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';
import classNames from 'classnames';
import { useIsTablet } from '@/app/[locale]/(shared)/hooks/useIsTablet';
import { SearchIcon } from '@/app/[locale]/(shared)/icons/SearchIcon';
import { makeSearchQueryWithFilters } from '@/app/[locale]/(shared)/utils/make-search-query-with-filters';
import { getSearchParamsFromQuery } from '@/app/[locale]/(shared)/utils/get-search-params-from-query';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';

export const DesktopSearch = () => {
  const router = useRouter();
  const searchBarRef = useRef<HTMLDivElement>(null);
  const {
    activeColumn,
    setActiveColumn,
    location,
    numberOfGuests,
    date,
    isSearchbarActive,
    setIsSearchbarActive,
    searchLocationInput
  } = useContext(SearchContext);
  const { selectedCurrency } = useContext(LanguageContext);

  useClickOutside(searchBarRef, () => {
    setActiveColumn(SearchColumnsEnum.None);
    setIsSearchbarActive(false);
  });

  const searchParams = useSearchParams();

  const onSearch = (): void => {
    setActiveColumn(SearchColumnsEnum.None);
    const currentSearchParams = getSearchParamsFromQuery(searchParams, selectedCurrency);
    if (!currentSearchParams) return;
    const query = makeSearchQueryWithFilters({
      ...currentSearchParams,
      city: location?.city,
      neighbourhood: location?.neighborhood,
      country: location?.country,
      date: date?.toLocaleDateString(),
      numberOfGuests: numberOfGuests > 0 ? numberOfGuests.toString() : undefined
    });

    router.push(`/browse/?${query}`);
  };

  const noLocation = !location?.city?.length && !searchLocationInput.length;
  const noWhen = !date;
  const noHowMany = !numberOfGuests;

  const hideSearchColumns =
    activeColumn === SearchColumnsEnum.None && !isSearchbarActive && noLocation && noWhen && noHowMany;

  const pathname = usePathname();
  const targetSegments = ['browse', 'saved-spaces'];

  const isBrowsePage = targetSegments.some(segment => pathname.includes(segment)); //TODO: FIND BETTER NAME FOR ALL PAGES THAT FIT THIS CRITERIA

  const isTablet = useIsTablet();

  const styles = classNames(['p-2 pl-6 flex rounded-full items-center justify-between bg-white'], {
    'tablet:w-[650px] desktop:w-[690px] h-[48px] hidden tablet:flex border border-nebula-200': isBrowsePage,
    'w-[800px] h-[56px] shadow-search': !isBrowsePage,
    'w-[500px]': isBrowsePage && isTablet
  });

  return (
    <div ref={searchBarRef} className={styles}>
      <div className="flex flex-grow items-center">
        <DesktopWhere />
      </div>

      <div className="flex gap-2 items-center">
        {!hideSearchColumns && (
          <>
            <DesktopWhen />
            <DesktopHowMany />
          </>
        )}
        <div className="ml-2">
          <IconButton
            className={`${isBrowsePage ? 'w-8 h-8' : ''}`}
            onClick={onSearch}
            size="regular"
            fill="white"
            icon={<SearchIcon />}
          />
        </div>
      </div>
    </div>
  );
};
