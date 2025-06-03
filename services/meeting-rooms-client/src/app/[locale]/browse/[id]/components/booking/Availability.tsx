import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DayAvailability } from '../DayAvailability';
import { WEEKLY_SCHEDULE } from '../mocks';
import { ChevronUpIcon } from '@/app/[locale]/(shared)/icons/ChevronUpIcon';

interface AvailabilityProps {
  selectedDay?: string;
}

const BookingAvailability: React.FC<AvailabilityProps> = ({ selectedDay }) => {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState<boolean>(false);

  return (
    <div>
      {!showAll ? (
        <div>
          <div className="flex items-center gap-2">
            <div className="text-strong text-body-sm">{t('browse:details.availability')}</div>
            <ChevronUpIcon
              onClick={() => setShowAll(true)}
              className="size-5 cursor-pointer self-center justify-self-end text-slate-900 sm:size-4 rotate-180"
            />
          </div>
        </div>
      ) : (
        <div>
          <>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <p className="text-strong text-body-sm ">{t('browse:details.availability')}</p>
                <div className="text-strong ">
                  <ChevronUpIcon
                    onClick={() => setShowAll(false)}
                    className="size-5 cursor-pointer self-center justify-self-end text-slate-900 sm:size-4"
                  />
                </div>
              </div>
            </div>
            {WEEKLY_SCHEDULE.map((schedule, index) => (
              <div key={schedule.day} className={index % 2 === 1 ? 'my-2' : ''}>
                <DayAvailability
                  day={t(`browse:details.${schedule.day}`)}
                  openingHours={schedule.hours.open}
                  closingHours={schedule.hours.close}
                />
              </div>
            ))}
          </>
        </div>
      )}
    </div>
  );
};

export default BookingAvailability;
