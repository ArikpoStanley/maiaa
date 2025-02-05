import { Calendar } from '@ui/Calendar';
import React, { useContext } from 'react';
import { SearchContext } from '@/providers/SearchProvider';
import { SearchColumnsEnum } from '@/enums/search-columns.enum';

export const DateInput = () => {
  const { date, setDate, setActiveColumn, setIsSearchCalendarModalOpen } = useContext(SearchContext);

  const onSelectDate = (date?: Date) => {
    setDate(date);
    setActiveColumn(SearchColumnsEnum.None);
    setIsSearchCalendarModalOpen(false);
  };

  return <Calendar selectedDate={date} setDate={onSelectDate} />;
};
