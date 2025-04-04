'use client';

import { Modal } from '@/app/[locale]/(shared)/components/Modal';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import React, { useContext } from 'react';
import { Filters } from '@/app/[locale]/browse/components/Filters';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { CancellationPolicyModal } from '@/app/[locale]/browse/components/CancellationPolicyModal';
import { LoadingButton } from '../../(shared)/components/LoadingButton';

export const FiltersModal = () => {
  const {
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    confirmFilters,
    resetFilters,
    totalResultsPerCurrentFilters,
    isFetchingTotalResults
  } = useContext(FiltersContext);
  const { t } = useTranslation();

  const clearAllHandler = () => {
    resetFilters();
  };

  const showSpacesHandler = () => {
    setIsFiltersModalOpen(false);
    confirmFilters();
  };

  const getLoadingButtonLabel = () => {
    console.log('totalResultsPerCurrentFilters', totalResultsPerCurrentFilters);
    if (totalResultsPerCurrentFilters === 0) {
      return t('browse:noSpacesFound');
    }

    return totalResultsPerCurrentFilters === 1
      ? t('browse:filters:showSpacesSingular', {
          number: isFetchingTotalResults ? '...' : totalResultsPerCurrentFilters
        })
      : t('browse:filters:showSpacesPlural', {
          number: isFetchingTotalResults ? '...' : totalResultsPerCurrentFilters
        });
  };

  const loadingButtonLabel = getLoadingButtonLabel();

  const filterFooter = (
    <div className="py-4 pl-6 pr-4 border-t flex gap-4 justify-between items-center">
      <p
        onClick={clearAllHandler}
        className="text-body-md tablet:text-label-sm tablet:font-medium cursor-pointer text-link active:text-midnight-400 tablet:hover:text-midnight-400"
      >
        {t('browse:filters:clearAll')}
      </p>
      <div className="flex items-center gap-4">
        <Button
          className="hidden tablet:flex"
          onClick={() => setIsFiltersModalOpen(false)}
          label={t('common:close')}
          buttonType="secondary"
        />
        <LoadingButton
          onClick={showSpacesHandler}
          buttonType="primary"
          disabled={totalResultsPerCurrentFilters === 0}
          label={loadingButtonLabel}
          isLoading={isFetchingTotalResults}
        />
      </div>
    </div>
  );

  return (
    <Modal
      size="md"
      content={
        <>
          <Filters />
          <CancellationPolicyModal />
        </>
      }
      footer={filterFooter}
      title={t('browse:filters.title')}
      isOpen={isFiltersModalOpen}
      onClose={() => setIsFiltersModalOpen(false)}
    />
  );
};
