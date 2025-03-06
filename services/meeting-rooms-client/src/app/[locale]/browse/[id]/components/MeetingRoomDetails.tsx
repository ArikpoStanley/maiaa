'use client';

import { MeetingRoomDetailsMobile } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsMobile';
import { MeetingRoomDetailsDesktop } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsDesktop';
import { Drawer } from '@/app/[locale]/(shared)/components/Drawer';

export const MeetingRoomDetails = () => {
  return (
    <>
      <div className="desktop:hidden">
        <MeetingRoomDetailsMobile />
      </div>
      <div className="hidden desktop:block">
        <MeetingRoomDetailsDesktop />
      </div>
      <Drawer />
    </>
  );
};
