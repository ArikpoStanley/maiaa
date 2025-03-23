'use client';

import { HeaderDark } from '@/app/[locale]/(shared)/components/DarkHeader';
import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { BrowsePageSubHeader } from './BrowsePageSubHeader';

interface IProps {
  numberOfResults: number;
}

export const BrowsePageHeader = ({ numberOfResults }: IProps) => {
  const { isSearchModalOpen } = useContext(SearchContext);
  const { authModalOpen } = useContext(AuthenticationContext);

  const isModalOpen = authModalOpen !== AuthModalType.NONE || isSearchModalOpen;

  return (
    <div className={`${isModalOpen ? 'z-10' : 'z-50'} sticky top-0 bg-white`}>
      <HeaderDark />
      <BrowsePageSubHeader numberOfResults={numberOfResults} />
    </div>
  );
};
