'use client';

import { UnderlineTabs, Tab as UnderlineTabItem } from '@/app/[locale]/(shared)/components/UnderlineTabs';
import React, { useMemo, useState, useEffect } from 'react';
import { useBookingFormStore } from '../../stores/bookingFormStore';
import { formatDateToDisplay } from '@/app/[locale]/(shared)/utils/date-utils';
import { DailyAddOns } from './DailyAddOns';

const BookingAddOns = () => {
  const dailyData = useBookingFormStore(state => state.dailyData);

  const [activeTabId, setActiveTabId] = useState<string | null>(null);

  const generatedTabs = useMemo((): UnderlineTabItem[] => {
    return Object.keys(dailyData)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
      .map(dateStr => {
        const date = new Date(dateStr);
        return {
          id: dateStr,
          label: formatDateToDisplay(date),
          content: <DailyAddOns date={date} />
        };
      });
  }, [dailyData]);

  useEffect(() => {
    if (!activeTabId && generatedTabs.length > 0) {
      setActiveTabId(generatedTabs[0].id);
    }
  }, [generatedTabs, activeTabId]);

  const activeTabIndex = useMemo(() => {
    if (!activeTabId) return 0;
    const index = generatedTabs.findIndex(tab => tab.id === activeTabId);
    return index >= 0 ? index : 0;
  }, [activeTabId, generatedTabs]);

  const handleTabChange = (index: number, tabId: string) => {
    setActiveTabId(tabId);
  };

  if (generatedTabs.length === 0) {
    return <div>Please select a date in the previous step to add extras.</div>;
  }

  if (generatedTabs.length === 1) {
    const singleDate = new Date(generatedTabs[0].id);
    return <DailyAddOns date={singleDate} />;
  }

  return (
    <div>
      <UnderlineTabs tabs={generatedTabs} activeIndex={activeTabIndex} onTabChange={handleTabChange} />
    </div>
  );
};

export default BookingAddOns;
