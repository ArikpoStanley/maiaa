'use client';

import React, { useContext } from 'react';
import { SearchContext } from '@/providers/SearchProvider';
import { Modal } from '@ui/Modal';
import { DateInput } from '@/components/search/shared/DateInput';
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
