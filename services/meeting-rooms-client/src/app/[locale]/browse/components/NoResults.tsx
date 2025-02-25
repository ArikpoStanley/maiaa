'use client';

import { useTranslation } from 'react-i18next';

export const NoResults = () => {
  const { t } = useTranslation();

  return (
    <div className="z-10 pt-[100px] tablet:pt-[140px] text-default text-center">
      <p className="text-display-md font-medium">{t('browse:noResults')}</p>
      <p className="text-body-sm mt-6">{t('browse:noResultsDescription')}</p>
    </div>
  );
};
