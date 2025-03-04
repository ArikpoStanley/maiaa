'use client';

import { MeetingRoomDetailsMobile } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsMobile';
import { MeetingRoomDetailsDesktop } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsDesktop';

export const MeetingRoomDetails = () => {
  return (
    <>
      <div className="desktop:hidden">
        <MeetingRoomDetailsMobile />
      </div>
      <div className="hidden desktop:block">
        <MeetingRoomDetailsDesktop />
      </div>
    </>
  );
};
