'use client';

import { useTranslation } from 'react-i18next';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { MapIcon } from '@/app/[locale]/(shared)/icons/MapIcon';
import { AvailabilityIcon } from '../../(shared)/icons/AvailabilityIcon';
import { MapIconNew } from '../../(shared)/icons/MapIconNew';
import { Calendar } from '../../(shared)/components/Calendar';
import { EmptyStateBookedSpaces } from './EmptyStateBookedSpaces';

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
        <h4 className="text-strong !font-normal text-[28px] leading-[28px]">My Bookings</h4>
      </div>
    </div>
  );
};
