

import React, { InputHTMLAttributes, useRef, useState, useEffect } from 'react';
import classNames from 'classnames';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import { Calendar } from '@/app/[locale]/(shared)/components/Calendar';       
import DayButton from './DayButton';                                          
import { formatDateToDisplay, addDays } from '@/app/[locale]/(shared)/utils/date-utils';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  errorMessage?: string;
  label?: string;
  onDateChange: (newDateDetails: {
    baseDate: Date;
    offset: number | null;
    displayValue: string;
  }) => void;
  baseDate: Date; 
  currentOffset: number | null; 
}

const DAY_OFFSETS_AVAILABLE = [1, 2, 3];

export const BookingEventDateInput = ({
  id,
  label,
  errorMessage,
  onDateChange,
  baseDate,
  currentOffset,
  ...rest
}: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const calendarContainerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLDivElement>(null);

  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [inputDisplayValue, setInputDisplayValue] = useState<string>('');

  useEffect(() => {
    let newDisplayValue = '';
    if (!baseDate || isNaN(baseDate.getTime())) {
        console.error("BookingEventDateInput received an invalid baseDate:", baseDate);
        setInputDisplayValue("Select a date");
        return;
    }

    if (currentOffset !== null && currentOffset > 0) {
      const endDate = addDays(baseDate, currentOffset);
      newDisplayValue = `${formatDateToDisplay(baseDate, true)} - ${formatDateToDisplay(endDate, true)}`;
    } else {
      newDisplayValue = formatDateToDisplay(baseDate, true);
    }
    setInputDisplayValue(newDisplayValue);
  }, [baseDate, currentOffset]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !inputRef.current?.contains(target) &&
        !toggleButtonRef.current?.contains(target) &&
        !calendarContainerRef.current?.contains(target)
      ) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCalendar]);

   const handleDateSelectFromCalendar = (date: Date | undefined) => {
    if (date) {
      const preservedOffset = currentOffset;
      let displayValue = '';

      if (preservedOffset !== null && preservedOffset > 0) {
        const endDate = addDays(date, preservedOffset);
        displayValue = `${formatDateToDisplay(date)} - ${formatDateToDisplay(endDate)}`;
      } else {
        displayValue = formatDateToDisplay(date);
      }

      onDateChange({
        baseDate: date,
        offset: preservedOffset,
        displayValue: displayValue,
      });
      setShowCalendar(false);
    }
  };

  const handleDayOffsetButtonClick = (dayOffsetValue: number) => {
    const newOffset = currentOffset === dayOffsetValue ? null : dayOffsetValue;
    let displayValue = '';

    if (newOffset !== null) {
      const endDate = addDays(baseDate, newOffset);
      displayValue = `${formatDateToDisplay(baseDate)} - ${formatDateToDisplay(endDate)}`;
    } else {
      displayValue = formatDateToDisplay(baseDate);
    }

    onDateChange({
      baseDate: baseDate,
      offset: newOffset,
      displayValue: displayValue,
    });
    setShowCalendar(false); 
  };

  const toggleCalendar = () => {
    setShowCalendar(prev => !prev);
  };

  return (
    <div>
      <div className="relative mb-4">
        <div className="relative z-0">
          <input
            {...rest} 
            id={id}
            value={inputDisplayValue} 
            ref={inputRef}
            readOnly 
            onFocus={(e) => { 
              setShowCalendar(true);
              if (rest.onFocus) {
                rest.onFocus(e);
              }
            }}
            onClick={() => setShowCalendar(true)}
            autoComplete="off"
            placeholder=" "
            className={classNames(
              'block p-0 pr-10 pt-7 pb-2 h-[58px] w-full text-strong text-label-md leading-4 bg-transparent border-0 border-b border-nebula-200 appearance-none focus:outline-none focus:ring-0 focus:border-nebula peer',
              { 'cursor-pointer': true },
              { 'border-b-error focus:border-b-error': errorMessage }
            )}
          />
          <div
            ref={toggleButtonRef}
            className={classNames(
              'absolute inset-y-0 right-0 flex items-center cursor-pointer p-2', // Added padding for the focus ring to have space
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-nebula-400 focus-visible:ring-offset-2 rounded-md'
            )} 
            onClick={toggleCalendar}
            role="button"
            tabIndex={0}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') toggleCalendar(); }}
            aria-haspopup="true"
            aria-expanded={showCalendar}
            aria-label="Toggle calendar"
          >
            <span className="text-link text-body-sm font-semibold " aria-hidden="true">
              Change
            </span>
          </div>
          <label
            htmlFor={id}
            className={classNames(
              'absolute text-label-md text-placeholder duration-300 transform -translate-y-6 scale-75 top-6 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-default peer-focus:font-medium rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto',
              { '!text-error': errorMessage }
            )}
          >
            {label}
          </label>
        </div>
        {errorMessage && <ErrorMessage msg={errorMessage} />}

        {showCalendar && (
          <div
            ref={calendarContainerRef}
            className="absolute left-0 z-50 mt-1 w-full sm:w-auto shadow-lg bg-white rounded-md border border-nebula-200"
          >
            <Calendar selectedDate={baseDate} setDate={handleDateSelectFromCalendar} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {DAY_OFFSETS_AVAILABLE.map(offset => (
          <DayButton
            key={offset}
            day={offset}
            onClick={() => handleDayOffsetButtonClick(offset)}
            isSelected={currentOffset === offset}
          />
        ))}
      </div>
    </div>
  );
};