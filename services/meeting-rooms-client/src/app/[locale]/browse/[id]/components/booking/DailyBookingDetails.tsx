'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { NumberOfGuestsInput } from '@/app/[locale]/browse/[id]/components/booking/NumberOfGuestsInput';
import BookingListBox from '@/app/[locale]/browse/[id]/components/booking/BookingListBox';
import BookingAvailability from '@/app/[locale]/browse/[id]/components/booking/Availability';
import { Input } from '@/app/[locale]/(shared)/components/Input';

interface DailyBookingDetailsProps {
  date: Date;
  numberOfGuests: number;
  isMultiDaySelection: boolean;
  onNumberOfGuestsChange: (value: number) => void;
}

export const DailyBookingDetails: React.FC<DailyBookingDetailsProps> = ({
  date,
  numberOfGuests,
  onNumberOfGuestsChange,
  isMultiDaySelection
}) => {
  const { t } = useTranslation();

  const dateId = date.toISOString().split('T')[0];

  const lessThanMinimumCharge = numberOfGuests < 3

  return (
    <div className={`space-y-4 ${isMultiDaySelection && 'pt-4'}`}>
      <div>
        <NumberOfGuestsInput
          label={t('browse:booking.guests')}
          value={numberOfGuests}
          onChange={onNumberOfGuestsChange}
          hintMessage={lessThanMinimumCharge ? t('browse:booking.minimumChargeApplied') : ''}
        />
      </div>

      <div>
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6 ">
          <div>
            <BookingListBox
              defaultText={t('browse:booking.startTime.placeholder')}
              label={t('browse:booking.startTime.label')}
            />
            <div className="mt-2">
              <BookingAvailability
              // forDate={date}
              />
            </div>
          </div>
          <div>
            <BookingListBox
              defaultText={t('browse:booking.endTime.placeholder')}
              label={t('browse:booking.endTime.label')}
            />
          </div>
        </div>
      </div>

      <div>
        <BookingListBox
          defaultText={t('browse:booking.eventType.placeholder')}
          label={t('browse:booking.eventType.label')}
        />
      </div>

      <div>
        <Input
          label={t('browse:booking.comments.label')}
          hintMessage={t('browse:booking.comments.hint')}
          type={'text'}
          name={`comments-${dateId}`}
          id={`comments-${dateId}`}
        />
      </div>
    </div>
  );
};
