import { DayAvailability } from '@/app/[locale]/browse/[id]/components/DayAvailability';
import { useTranslation } from 'react-i18next';

export const Availability = () => {
  const { t } = useTranslation();

  return (
    <>
      <p className="text-display-sm desktop:text-body-lg font-medium desktop:font-semibold mb-8 desktop:mb-2 text-strong">
        {t('browse:details.availability')}
      </p>
      <DayAvailability day={t('browse:details.monday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
      <div className="my-2">
        <DayAvailability day={t('browse:details.tuesday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
      </div>
      <DayAvailability day={t('browse:details.wednesday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
      <div className="my-2">
        <DayAvailability day={t('browse:details.thursday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
      </div>
      <DayAvailability day={t('browse:details.friday')} openingHours={'6:30 AM'} closingHours={'10:30 PM'} />
      <div className="my-2">
        <DayAvailability day={t('browse:details.saturday')} openingHours={'10:00 AM'} closingHours={'11:00 PM'} />
      </div>
      <DayAvailability day={t('browse:details.sunday')} openingHours={'10:00 AM'} closingHours={'9:00 PM'} />
    </>
  );
};
