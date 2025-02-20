import { getDateButtonLabel } from '@/app/[locale]/(shared)/components/search/utils/when';
import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { useTranslation } from 'react-i18next';

export const MobileWhen = () => {
  const { date, setIsSearchCalendarModalOpen } = useContext(SearchContext);
  const { t } = useTranslation();

  return (
    <div
      onClick={() => setIsSearchCalendarModalOpen(true)}
      className="rounded-sm border border-nebula-100 shadow-sm px-4 py-3 my-2"
    >
      <p className="label-sm font-medium text-strong">{t('common:search.when')}</p>
      <p className={`body-md  ${date ? 'text-strong' : 'text-placeholder'}`}>
        {getDateButtonLabel(t('common:search.addDate'), date)}
      </p>
    </div>
  );
};
