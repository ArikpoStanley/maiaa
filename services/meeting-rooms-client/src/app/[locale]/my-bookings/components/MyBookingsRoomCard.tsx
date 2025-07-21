'use client';

import { MeetingRoomType } from '@/data/schemas/meeting-room';
import { useTranslation } from 'react-i18next';
import { formatCurrency } from '@/data/utils/format-currency';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { HeartIcon } from '@/app/[locale]/(shared)/icons/HeartIcon';
import { VenuePricingEnum } from '@/app/[locale]/browse/enums/venue-pricing.enum';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { MeetingRoomCardCarousel } from '@/app/[locale]/browse/components/MeetingRoomCardCarousel';
import { useRouter } from 'next/navigation';

interface Props {
  meetingRoom: MeetingRoomType;
  disableArrows?: boolean;
}

export const MyBookingsRoomCard = ({ meetingRoom, disableArrows = false }: Props) => {
  const { t } = useTranslation();
  const router = useRouter();

  const maxLength = 75;

  const isAvailableForHalfDay = meetingRoom.pricingPlans.some(plan => plan.reservationType === 'half-day');
  const isAvailableForFullDay = meetingRoom.pricingPlans.some(plan => plan.reservationType === 'full-day');
  const isAvailableForHalfAndFullDay = isAvailableForHalfDay && isAvailableForFullDay;

  return (
    <div key={meetingRoom.id}>
      <MeetingRoomCardCarousel
        meetingRoomId={meetingRoom.id}
        images={meetingRoom.gallery.images.map(image => image.image)}
        disableArrows={disableArrows}
      />

      <div className="mt-[18px] flex justify-between items-center">
        <p
          onClick={() => router.push('/browse/' + meetingRoom.id)}
          className="text-strong leading-8 hover:cursor-pointer text-display-xs font-medium overflow-hidden whitespace-nowrap"
        >
          {meetingRoom.title}
        </p>
        <IconButton icon={<HeartIcon />} onClick={() => {}} buttonType="secondary" />
      </div>
      <p className="text-strong text-label-xs font-medium leading-[14px]">
        {meetingRoom.primaryLocation.neighborhood}, {meetingRoom.primaryLocation.city}
      </p>
      <p className="mt-[14px] mb-4 text-body-sm text-default font-light">
        {meetingRoom.description.length > maxLength
          ? `${meetingRoom.description.substring(0, maxLength)}...`
          : meetingRoom.description}
      </p>
      <div className="flex justify-between text-label-xs text-default">
        <p>
          {1} - {meetingRoom.numberOfGuests} {t('browse:meetingRoomCard.guests')}
        </p>
        <p>
          {isAvailableForHalfAndFullDay
            ? t('browse:details.halfAndFullDayAvailability')
            : isAvailableForHalfDay
              ? t('browse:details.halfDayAvailability')
              : t('browse:details.fullDayAvailability')}
        </p>
      </div>
      <p className="flex justify-end mt-1 text-default text-label-xs">
        <span>{t('browse:meetingRoomCard.from')}</span>
        <span className="font-semibold ml-1">
          {formatCurrency(meetingRoom.pricingPlans[0].amount, meetingRoom.pricingPlans[0].currency, 'en-US')}
        </span>
        <span className="ml-1">
          {meetingRoom.pricingPlans[0].type === VenuePricingEnum.PerPerson
            ? t('browse:meetingRoomCard.perPerson')
            : t('browse:meetingRoomCard.perVenue')}
        </span>
      </p>
    </div>
  );
};
