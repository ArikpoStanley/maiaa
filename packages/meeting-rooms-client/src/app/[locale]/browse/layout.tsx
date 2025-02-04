import React from 'react';
import { BrowsePageHeaders } from '@/app/[locale]/browse/components/BrowsePageHeaders';
import { BrowsePageSubHeader } from '@/app/[locale]/browse/components/BrowsePageSubHeader';

export default function Layout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <BrowsePageHeaders />
      <div className={'max-w-screen-wide mx-auto px-5 pt-[112px]'}>
        <BrowsePageSubHeader />
        {children}
      </div>
    </>
  );
}
