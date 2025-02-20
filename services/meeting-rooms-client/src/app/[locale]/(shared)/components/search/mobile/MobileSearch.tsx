'use client';

import { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { useTranslation } from 'react-i18next';
import { SearchIcon } from '@/app/[locale]/(shared)/icons/SearchIcon';

export const MobileSearch = () => {
  const { setIsSearchModalOpen } = useContext(SearchContext);
  const { t } = useTranslation();

  return (
    <div
      className="p-2 pl-6 h-[56px] rounded-full flex items-center justify-between bg-white shadow-search
                 active:scale-95 transition-transform"
      onClick={() => setIsSearchModalOpen(true)}
    >
      <p className="text-searchInput text-body-md">{t('common:search.title')}</p>
      <IconButton fill="white" icon={<SearchIcon />} />
    </div>
  );
};
