import { HeaderDark } from '@/app/[locale]/(shared)/components/DarkHeader';
import { BrowsePageSubHeader } from '@/app/[locale]/browse/components/BrowsePageSubHeader';
import React from 'react';
import { MeetingRoomCardLoadingSkeleton } from '@/app/[locale]/browse/components/MeetingRoomCardLoadingSkeleton';

export default function Loading() {
  return (
    <div className="z-50 sticky top-0 bg-white">
      <HeaderDark />
      <BrowsePageSubHeader numberOfResults={0} />
      <div className={'max-w-screen-wide mx-auto px-5'}>
        <div className="z-10 pb-20 grid grid-cols-1 gap-y-12 tablet:grid-cols-2 tablet:gap-x-12 tablet:gap-y-20 desktop:grid-cols-3">
          <MeetingRoomCardLoadingSkeleton />
          <MeetingRoomCardLoadingSkeleton />
          <MeetingRoomCardLoadingSkeleton />
          <MeetingRoomCardLoadingSkeleton />
          <MeetingRoomCardLoadingSkeleton />
          <MeetingRoomCardLoadingSkeleton />
          <MeetingRoomCardLoadingSkeleton />
        </div>
      </div>
    </div>
  );
}
