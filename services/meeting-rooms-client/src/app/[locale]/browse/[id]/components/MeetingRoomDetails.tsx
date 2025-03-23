'use client';

import { MeetingRoomDetailsMobile } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsMobile';
import { MeetingRoomDetailsDesktop } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsDesktop';
import { Drawer } from '@/app/[locale]/(shared)/components/Drawer';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';

export const MeetingRoomDetails = () => {
  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? <MeetingRoomDetailsMobile /> : <MeetingRoomDetailsDesktop />}
      <Drawer />
    </>
  );
};
