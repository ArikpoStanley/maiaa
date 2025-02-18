'use client';

import { MeetingRoomType } from '@/data/schemas/meeting-room';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@ui/IconButton';
import { Button } from '@ui/Button';
import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { HeartIcon } from '@/app/[locale]/(shared)/icons/HeartIcon';

interface Props {
  meetingRoom: MeetingRoomType;
}

export const MeetingRoomCard = ({ meetingRoom }: Props) => {
  const { t } = useTranslation();

  return (
    <div key={meetingRoom.id}>
      <div className="relative group">
        <img className="group aspect-[4/5] cursor-pointer" src={meetingRoom.image} alt="meeting-room-image" />
        <Button
          className="absolute hover:!bg-nebula-950 right-6 bottom-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out backdrop-blur-[2.5px]"
          size="lg"
          buttonType="tertiary"
          label={t('browse:meetingRoomCard.viewLocation')}
        />
        <div className="w-full flex justify-between absolute px-3 bottom-[calc(50%-20px)]">
          <IconButton
            buttonType="secondary"
            onClick={() => {}}
            fill="default"
            icon={<ChevronLeftIcon />}
            className="opacity-0 translate-x-[-20px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out hover:bg-gray-200"
          />
          <IconButton
            buttonType="secondary"
            onClick={() => {}}
            fill="default"
            icon={<ChevronRightIcon />}
            className="opacity-0 translate-x-[20px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out hover:bg-gray-200"
          />
        </div>
      </div>
      <div className="mt-4 flex justify-between items-end">
        <p className="text-strong text-display-xs font-medium">{meetingRoom.name}</p>
        <IconButton icon={<HeartIcon />} onClick={() => {}} buttonType="secondary" />
      </div>
      <p className="text-strong text-label-xs font-medium">
        {meetingRoom.location.neighborhood}, {meetingRoom.location.city}
      </p>
      <p className="mt-3 text-body-sm text-default font-light">{meetingRoom.description}</p>
      <p className="mt-4 text-label-xs text-default">
        {1} - {meetingRoom.capacity} {t('browse:meetingRoomCard.guests')}
      </p>
    </div>
  );
};
