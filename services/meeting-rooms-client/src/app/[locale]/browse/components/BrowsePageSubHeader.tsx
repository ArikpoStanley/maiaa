'use client';
import { Button } from '@ui/Button';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@ui/IconButton';
import { FiltersContext } from '@/providers/FiltersProvider';
import React, { useContext, useEffect } from 'react';
import { SearchContext } from '@/providers/SearchProvider';
import { AuthenticationContext, AuthModalType } from '@/providers/AuthenticationProvider';
import { useScreenWidth } from '@/app/[locale]/(shared)/hooks/useScreenWidth';

export const BrowsePageSubHeader = () => {
  const { t } = useTranslation();
  const { setIsFiltersModalOpen } = useContext(FiltersContext);

  const { isSearchModalOpen } = useContext(SearchContext);
  const { authModalOpen } = useContext(AuthenticationContext);

  const isModalOpen = authModalOpen !== AuthModalType.NONE || isSearchModalOpen;

  useScreenWidth();

  const headerWidth = document?.getElementById('meeting-rooms-list')?.offsetWidth;

  return (
    <div className={`fixed top-90 bg-white ${isModalOpen ? 'z-10' : 'z-50'} `} style={{ width: headerWidth }}>
      <div className="flex items-center justify-between mb-4 tablet:mb-8">
        <p className="text-default text-label-lg">
          {t('browse:weFound')} 10 {t('browse:locations')}
        </p>

        <div className="flex gap-4">
          <Button className="hidden tablet:flex" label={t('browse:map')} icon="map-grey.svg" buttonType="secondary" />
          <Button
            onClick={() => setIsFiltersModalOpen(prev => !prev)}
            className="hidden tablet:flex"
            label={t('browse:filter')}
            icon="filter-grey.svg"
            buttonType="secondary"
          />
          <IconButton className="tablet:hidden" icon="map.svg" size="lg" buttonType="secondary" />
          <IconButton
            onClick={() => setIsFiltersModalOpen(prev => !prev)}
            className="tablet:hidden"
            icon="filter-grey.svg"
            size="lg"
            buttonType="secondary"
          />
        </div>
      </div>
    </div>
  );
};
