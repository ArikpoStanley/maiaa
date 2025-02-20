import { Calendar } from '@/app/[locale]/(shared)/components/Calendar';
import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';

export const DateInput = () => {
  const { date, setDate, setActiveColumn, setIsSearchCalendarModalOpen } = useContext(SearchContext);

  const onSelectDate = (date?: Date) => {
    setDate(date);
    setActiveColumn(SearchColumnsEnum.None);
    setIsSearchCalendarModalOpen(false);
  };

  return <Calendar selectedDate={date} setDate={onSelectDate} />;
};
