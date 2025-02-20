'use client';

import { HeaderDark } from '@/app/[locale]/(shared)/components/DarkHeader';
import React, { useContext } from 'react';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { useScreenWidth } from '@/app/[locale]/(shared)/hooks/useScreenWidth';

const SCROLL_WIDTH = 15;

export const BrowsePageHeaders = () => {
  const isMobile = useIsMobile();
  const { isSearchModalOpen } = useContext(SearchContext);
  const { authModalOpen } = useContext(AuthenticationContext);
  const screenWidth = useScreenWidth();

  const isModalOpen = authModalOpen !== AuthModalType.NONE || isSearchModalOpen;

  const headerWidth = isMobile ? screenWidth : screenWidth - SCROLL_WIDTH;

  return (
    <div className={`${isModalOpen ? 'z-10' : 'z-50'} fixed top-0 bg-white`} style={{ width: headerWidth }}>
      <HeaderDark />
    </div>
  );
};
