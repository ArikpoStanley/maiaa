'use client';

import { MEETING_ROOMS } from '@/_mocks/meeting_rooms_mock';
import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';

interface IProps {
  meetingRooms: any;
}

export const MeetingCardsList = ({ meetingRooms }: IProps) => {
  const { t } = useTranslation();

  console.log(meetingRooms);
  return (
    <>
      <div
        id={'meeting-rooms-list'}
        className="z-10 pt-[80px] tablet:pt-[112px] grid grid-cols-1 gap-y-12 tablet:grid-cols-2 tablet:gap-x-12 tablet:gap-y-20 desktop:grid-cols-3"
      >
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
