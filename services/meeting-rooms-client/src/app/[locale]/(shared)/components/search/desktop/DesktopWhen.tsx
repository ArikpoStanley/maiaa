'use client';

import 'react-day-picker/dist/style.css';
import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { useTranslation } from 'react-i18next';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { DateInput } from '@/app/[locale]/(shared)/components/search/shared/DateInput';
import { getDateButtonLabel } from '@/app/[locale]/(shared)/components/search/utils/when';
import { SearchButton } from '@/app/[locale]/(shared)/components/SearchButton';
import { usePathname } from 'next/navigation';
import { useIsTablet } from '@/app/[locale]/(shared)/hooks/useIsTablet';

export const DesktopWhen = () => {
  const { date, activeColumn, setActiveColumn } = useContext(SearchContext);
  const { t } = useTranslation();

  const isBrowsePage = usePathname().includes('browse');
  const isTablet = useIsTablet();
  const isShortDate = isTablet && isBrowsePage;

  const onDateButtonClick = () => {
    setActiveColumn(activeColumn === SearchColumnsEnum.When ? SearchColumnsEnum.None : SearchColumnsEnum.When);
  };

  return (
    <div className="relative">
      <SearchButton
        className={`${isBrowsePage ? '!py-1.5' : ''}`}
        label={getDateButtonLabel(t('common:search.addDate'), date, isShortDate)}
        onClick={onDateButtonClick}
      />

      {activeColumn === SearchColumnsEnum.When && (
        <div
          className={`bg-white absolute rounded-xl w-fit left-[-120px] animate-fade-i z-50 ${isBrowsePage ? 'border shadow-elevationMd top-[52px]' : 'top-[62px]'}`}
        >
          <DateInput />
        </div>
      )}
    </div>
  );
};
