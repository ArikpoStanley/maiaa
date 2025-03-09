import { DayAvailability } from '@/app/[locale]/browse/[id]/components/DayAvailability';
import { useTranslation } from 'react-i18next';
import { WEEKLY_SCHEDULE } from './mocks/mocks';
import { WeeklyScheduleType } from '../types/weekly-schedule.type';

interface IProps {
  weeklySchedule: WeeklyScheduleType[];
}

export const Availability = ({ weeklySchedule }: IProps) => {
  const { t } = useTranslation();

  return (
    <>
      <p className="text-display-sm desktop:text-body-lg font-medium desktop:font-semibold mb-8 desktop:mb-2 text-strong">
        {t('browse:details.availability')}
      </p>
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
  );
};
