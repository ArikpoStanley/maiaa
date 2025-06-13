'use client';

import { useTranslation } from 'react-i18next';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { MapIcon } from '@/app/[locale]/(shared)/icons/MapIcon';
import { AvailabilityIcon } from '../../(shared)/icons/AvailabilityIcon';
import { MapIconNew } from '../../(shared)/icons/MapIconNew';
import { Calendar } from '../../(shared)/components/Calendar';

export const SavedSpacesPageSubHeader = () => {
  const { t } = useTranslation();

  const calendarContainerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const toggleButtonMobileRef = useRef<HTMLDivElement>(null);

  const [showCalendar, setShowCalendar] = useState<boolean>(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !toggleButtonMobileRef.current?.contains(target) &&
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

  return (
    <div className={`px-5 relative desktop:px-0 max-w-[1311px] mx-auto w-full bg-white z-30`}>
      <div className="flex pt-6 pb-6 desktop:pb-[32px] desktop:pt-[40px] items-center justify-between">
        <h4 className="text-strong !font-normal text-[28px] leading-[28px]">Saved spaces</h4>

        <div className="flex space-x-4 items-center">
          <button className="hidden text-default h-[40px] tablet:flex items-center py-3 tablet:py-2.5 px-5 tablet:px-4 text-label-sm leading-6 tablet:leading-[20px] bg-white border border-nebula-100 hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200 rounded-full justify-center font-medium focus:outline-nebula-400 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] w-[92px] ">
            <MapIconNew className="text-default h-[20px] w-[20px] " />
            <span className="ml-2">{t('browse:map')}</span>
          </button>

          <button
            className="hidden text-default tablet:flex items-center py-3 tablet:py-2.5 px-5 tablet:px-4 text-label-sm leading-[20px] tablet:leading-[20px] bg-white border border-nebula-100 hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200 rounded-full justify-center font-medium focus:outline-nebula-400 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] w-[187px] h-[40px]"
            ref={toggleButtonRef}
            onClick={() => setShowCalendar(!showCalendar)}
          >
            <AvailabilityIcon className="text-default !h-[20px] !w-[20px] " />
            <span className="ml-2 shrink-0">Check availability</span>
          </button>
          <IconButton
            className="tablet:hidden"
            icon={<MapIcon />}
            fill="default"
            size="allTen"
            buttonType="secondary"
          />
          <div ref={toggleButtonMobileRef} className="tablet:hidden">
            <IconButton
              onClick={() => setShowCalendar(!showCalendar)}
              className="tablet:hidden"
              fill="default"
              icon={<AvailabilityIcon className="text-default" />}
              size="allTen"
              buttonType="secondary"
            />
          </div>
        </div>
      </div>

      {showCalendar && (
        <div
          ref={calendarContainerRef}
          className="absolute right-0 z-50 mt-1 w-full sm:w-auto shadow-lg bg-white rounded-md border border-nebula-200"
        >
          <Calendar selectedDate={new Date()} setDate={() => {}} />
        </div>
      )}
    </div>
  );
};
