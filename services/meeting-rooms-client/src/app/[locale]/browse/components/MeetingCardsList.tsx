'use client';

import { MEETING_ROOMS } from '@/_mocks/meeting_rooms_mock';
import { MeetingRoomCard } from '@ui/MeetingRoomCard';
import { Button } from '@ui/Button';
import { useTranslation } from 'react-i18next';

export const MeetingCardsList = () => {
  const { t } = useTranslation();

  return (
    <>
      <div id={'meeting-rooms-list'} className="z-10 pt-[80px] tablet:pt-[112px] grid grid-cols-1 gap-y-12 tablet:grid-cols-2 tablet:gap-x-12 tablet:gap-y-20 desktop:grid-cols-3">
        {MEETING_ROOMS.map(meetingRoom => (
          <MeetingRoomCard meetingRoom={meetingRoom} key={meetingRoom.id} />
        ))}
      </div>
      <div className="flex justify-center mt-20 mb-10">
        <Button label={t('browse:loadMore')} buttonType="secondary" />
      </div>
    </>
  );
};
