import React from 'react';
import InfoLabelAndValue from '../InfoLabelAndValue';
import { useTranslation } from 'react-i18next';

interface EventDetailsForDayProps {
  day: number;
  // when: string;
  guests: number;
  // startTime: string;
  // endTime: string;
  // totalTime: string;
  eventType: string;
  experiences: {
    experienceName: string;
    frequency: number;
  }[];
  addOns: {
    addOnName: string;
    frequency: number;
  }[];
  comments: string;
}

const EventDetailsForDay = ({
  day,
  // when,
  guests,
  // startTime,
  // endTime,
  // totalTime,
  eventType,
  experiences = [],
  addOns = [],
  comments
}: EventDetailsForDayProps) => {
  const { t } = useTranslation();

  return (
    <div>
      <h6 className="mb-4 text-strong font-semibold text-body-sm">
        {t('browse:booking.day')} {day}
      </h6>

      <div className="space-y-4">
        <InfoLabelAndValue label={t('browse:booking.date')} value={'Thursday, May 8, 2025'} />
        <InfoLabelAndValue label={t('browse:booking.guests')} value={guests} />
        <div className="grid grid-cols-2 gap-10">
          <InfoLabelAndValue label={t('browse:booking.startTime.label')} value={'09:00'} />
          <InfoLabelAndValue label={t('browse:booking.endTime.label')} value={'13:00'} />
        </div>
        <InfoLabelAndValue label={t('browse:booking.bookingDuration')} value={'4 hours (half-day)'} />
        <InfoLabelAndValue label={t('browse:booking.eventType.label')} value={eventType} />
        {experiences.length > 0 && (
          <div>
            <div className="grid grid-cols-2 gap-10">
              <div className="mb-1 text-body-xs font-medium text-placeholder">{t('browse:booking.experiences')}</div>
              <div className="mb-1 text-body-xs font-medium text-placeholder">{t('browse:booking.amount')}</div>
            </div>
            <div className="grid grid-cols-2 gap-10 gap-y-2">
              {experiences.map(exp => (
                <React.Fragment key={exp.experienceName}>
                  <div className="text-body-sm text-strong max-w-[380px]">{exp.experienceName}</div>
                  <div className="text-body-sm text-strong max-w-[380px]">{exp.frequency}</div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {addOns.length > 0 && (
          <div>
            <div className="grid grid-cols-2 gap-10">
              <div className="mb-1 text-body-xs font-medium text-placeholder">{t('browse:booking.addOns')}</div>
              <div className="mb-1 text-body-xs font-medium text-placeholder">{t('browse:booking.amount')}</div>
            </div>
            <div className="grid grid-cols-2 gap-10 gap-y-2">
              {addOns.map(addOn => (
                <React.Fragment key={addOn.addOnName}>
                  <div className="text-body-sm text-strong max-w-[380px]">{addOn.addOnName}</div>
                  <div className="text-body-sm text-strong max-w-[380px]">{addOn.frequency}</div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <InfoLabelAndValue label={t('browse:booking.comments.label')} value={comments} />

      </div>

      <div className="mt-6 h-px bg-nebula-100 " />
    </div>
  );
};

export default EventDetailsForDay;
