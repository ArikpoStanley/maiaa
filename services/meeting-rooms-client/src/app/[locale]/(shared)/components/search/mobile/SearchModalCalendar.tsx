'use client';

import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { Modal } from '@/app/[locale]/(shared)/components/Modal';
import { DateInput } from '@/app/[locale]/(shared)/components/search/shared/DateInput';
import { useTranslation } from 'react-i18next';

export const SearchModalCalendar = () => {
  const { isSearchCalendarModalOpen, setIsSearchCalendarModalOpen } = useContext(SearchContext);
  const { t } = useTranslation();

  return (
    <Modal
      heightFitContent
      hideFooter
      size="md"
      title={t('common:search.addDate')}
      content={<DateInput />}
      onClose={() => setIsSearchCalendarModalOpen(false)}
      isOpen={isSearchCalendarModalOpen}
    />
  );
};
