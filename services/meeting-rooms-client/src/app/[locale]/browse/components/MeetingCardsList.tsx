'use client';

import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { MeetingRoomSearchResult } from '@/data/schemas/meeting-room-search-result';

interface IProps {
  meetingRoomsSearchResult: MeetingRoomSearchResult;
}

export const MeetingCardsList = ({ meetingRoomsSearchResult }: IProps) => {
  const { t } = useTranslation();

  return (
    <>
      <div
        id={'meeting-rooms-list'}
        className="z-10 pt-[80px] tablet:pt-[112px] grid grid-cols-1 gap-y-12 tablet:grid-cols-2 tablet:gap-x-12 tablet:gap-y-20 desktop:grid-cols-3"
      >
        {meetingRoomsSearchResult.meetingRooms.map(meetingRoom => (
          <MeetingRoomCard meetingRoom={meetingRoom} key={meetingRoom.id} />
        ))}
      </div>
      {meetingRoomsSearchResult.pagination.hasNext && (
        <div className="flex justify-center mt-20 mb-10">
          <Button label={t('browse:loadMore')} buttonType="secondary" />
        </div>
      )}
    </>
  );
};
