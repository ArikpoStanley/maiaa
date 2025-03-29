'use client';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import React, { useContext, useEffect, useState } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { MapIcon } from '@/app/[locale]/(shared)/icons/MapIcon';
import { FilterIcon } from '@/app/[locale]/(shared)/icons/FilterIcon';

interface IProps {
  numberOfResults: number;
}

export const BrowsePageSubHeader = ({ numberOfResults }: IProps) => {
  const { t } = useTranslation();
  const { setIsFiltersModalOpen, isFiltersModalOpen } = useContext(FiltersContext);

  const { isSearchModalOpen } = useContext(SearchContext);
  const { authModalOpen } = useContext(AuthenticationContext);
  const isModalOpen = authModalOpen !== AuthModalType.NONE || isSearchModalOpen || isFiltersModalOpen;

  return (
    <div className={`px-5 max-w-screen-wide mx-auto w-full bg-white ${isModalOpen ? 'z-10' : 'z-30'}`}>
      <div className="flex pb-4 tablet:pb-8 tablet:pt-4 items-center tablet:items-end justify-between">
        <p className="text-default text-label-lg">
          {numberOfResults === 1
            ? t('browse:weFoundSingular', { number: numberOfResults })
            : t('browse:weFoundPlural', { number: numberOfResults })}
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
