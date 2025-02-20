'use client';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import React, { useContext, useEffect, useState } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { useScreenWidth } from '@/app/[locale]/(shared)/hooks/useScreenWidth';
import { MapIcon } from '@/app/[locale]/(shared)/icons/MapIcon';
import { FilterIcon } from '@/app/[locale]/(shared)/icons/FilterIcon';

interface IProps {
  numberOfResults: number;
}

export const BrowsePageSubHeader = ({ numberOfResults }: IProps) => {
  const { t } = useTranslation();
  const { setIsFiltersModalOpen } = useContext(FiltersContext);

  const { isSearchModalOpen } = useContext(SearchContext);
  const { authModalOpen } = useContext(AuthenticationContext);
  const [headerWidth, setHeaderWidth] = useState(0);

  const isModalOpen = authModalOpen !== AuthModalType.NONE || isSearchModalOpen;

  const screenWidth = useScreenWidth();

  useEffect(() => {
    const updatedHeaderWidth = document.getElementById('meeting-rooms-list')?.offsetWidth;
    setHeaderWidth(updatedHeaderWidth || 0);
  }, [screenWidth]);

  return (
    <div
      className={`fixed h-[80px] tablet:h-[112px] bg-white ${isModalOpen ? 'z-10' : 'z-30'} `}
      style={{ width: headerWidth }}
    >
      <div className="flex pt-4 tablet:pt-10 items-center justify-between">
        <p className="text-default text-label-lg">
          {t('browse:weFound')} {numberOfResults} {t('browse:locations')}
        </p>

        <div className="flex gap-4">
          <Button
            className="hidden tablet:flex"
            label={t('browse:map')}
            iconFill="default"
            icon={<MapIcon />}
            buttonType="secondary"
          />
          <Button
            onClick={() => setIsFiltersModalOpen(prev => !prev)}
            className="hidden tablet:flex"
            label={t('browse:filter')}
            iconFill="default"
            icon={<FilterIcon />}
            buttonType="secondary"
          />
          <IconButton className="tablet:hidden" icon={<MapIcon />} fill="default" size="lg" buttonType="secondary" />
          <IconButton
            onClick={() => setIsFiltersModalOpen(prev => !prev)}
            className="tablet:hidden"
            fill="default"
            icon={<FilterIcon />}
            size="lg"
            buttonType="secondary"
          />
        </div>
      </div>
    </div>
  );
};
