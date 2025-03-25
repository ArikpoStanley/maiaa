import { DayPicker } from 'react-day-picker';
import React from 'react';
import '@/app/[locale]/(shared)/styles/calendar.css';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';
import { getIconFill } from '../utils/get-icon-fill';

interface ICalendarProps {
  selectedDate: Date | undefined;
  setDate: (date?: Date) => void;
}

export const Calendar = ({ selectedDate, setDate }: ICalendarProps) => {
  const todaysDate = new Date(new Date().setHours(0, 0, 0, 0));
  const isTodayDateSelected = todaysDate.getTime() === selectedDate?.getTime();
  const isMobile = useIsMobile();

  return (
    <DayPicker
      mode={'single'}
      selected={selectedDate}
      components={{ Chevron: props => <Chevron orientation={props.orientation} /> }}
      showOutsideDays
      defaultMonth={selectedDate ?? todaysDate}
      fixedWeeks={isMobile}
      startMonth={todaysDate}
      weekStartsOn={1}
      classNames={{
        root: 'p-6 flex m-0 justify-center text-strong',
        month_grid: 'mt-6',
        weekday: 'text-label-xs font-semibold text-strong',
        day_button: 'w-12 h-12',
        day: 'hover:bg-slate-100 rounded-full',
        caption_label: 'text-body-md font-semibold text-strong',
        disabled: 'text-disabled hover:bg-transparent',
        outside: 'text-disabled',
        today: `${!isTodayDateSelected ? 'shadow-todayCalendar' : ''}`,
        button_previous: 'mr-5',
        selected: `bg-strong text-white rounded-full hover:bg-strong ${isTodayDateSelected ? 'ring ring-nebula-100' : ''}`
      }}
      onSelect={setDate}
      formatters={{
        formatWeekdayName: weekday => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][weekday.getDay()]
      }}
      modifiers={{ today: new Date() }}
      disabled={{ before: new Date() }}
    />
  );
};

const Chevron = ({ orientation }: { orientation?: string }) => {
  return orientation === 'left' ? (
    <ChevronLeftIcon fill={getIconFill('strong').fill} />
  ) : (
    <ChevronRightIcon fill={getIconFill('strong').fill} />
  );
};
