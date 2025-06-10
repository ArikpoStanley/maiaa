'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { NumberOfGuestsInput } from '@/app/[locale]/browse/[id]/components/booking/NumberOfGuestsInput';
import BookingListBox from '@/app/[locale]/browse/[id]/components/booking/BookingListBox';
import BookingAvailability from '@/app/[locale]/browse/[id]/components/booking/Availability';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import BookingStartTime from './BookingStartTime';
import { formatDateToISO } from '@/app/[locale]/(shared)/utils/date-utils';
import { useBookingFormStore } from '../../stores/bookingFormStore';
import BookingEndTime from './BookingEndTime';
import BookingEventType from './BookingEventType';

interface DailyBookingDetailsProps {
  date: Date;
  isMultiDaySelection: boolean;
}

export const DailyBookingDetails: React.FC<DailyBookingDetailsProps> = ({ date, isMultiDaySelection }) => {
  const { t } = useTranslation();

  const dateId = formatDateToISO(date);

  const dayData = useBookingFormStore(state => state.getDayData(dateId));

  const updateDailyDetail = useBookingFormStore(state => state.updateDailyDetail);

  if (!dayData) {
    return null;
  }

  const lessThanMinimumCharge = dayData.numberOfGuests < 3;

  return (
    <div className={`space-y-4 ${isMultiDaySelection && 'pt-4'}`}>
      <div>
        <NumberOfGuestsInput
          label={t('browse:booking.guests')}
          value={dayData.numberOfGuests}
          onChange={value => updateDailyDetail(dateId, 'numberOfGuests', value)}
          hintMessage={lessThanMinimumCharge ? t('browse:booking.minimumChargeApplied') : ''}
        />
      </div>

      <div>
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6 ">
          <div>
            <BookingStartTime defaultText={'08:00'} label={t('browse:booking.startTime.label')} />
            <div className="mt-2">
              <BookingAvailability
              // forDate={date}
              />
            </div>
          </div>
          <div>
            <BookingEndTime
              defaultText={t('browse:booking.endTime.placeholder')}
              label={t('browse:booking.endTime.label')}
            />
          </div>
        </div>
      </div>

      <div>
        <BookingEventType
          defaultText={t('browse:booking.eventType.placeholder')}
          label={t('browse:booking.eventType.label')}
          value={dayData.eventType}
          onChange={newEventType => updateDailyDetail(dateId, 'eventType', newEventType)}
        />
      </div>

      <div>
        <Input
          label={t('browse:booking.comments.label')}
          hintMessage={t('browse:booking.comments.hint')}
          type={'text'}
          name={`comments-${dateId}`}
          id={`comments-${dateId}`}
          value={dayData.comments}
          onChange={e => updateDailyDetail(dateId, 'comments', e.target.value)}
        />
      </div>
    </div>
  );
};
