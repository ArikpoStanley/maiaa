// app/[locale]/browse/[id]/components/booking/BookingAddOns.tsx
'use client';

import { UnderlineTabs, Tab as UnderlineTabItem } from '@/app/[locale]/(shared)/components/UnderlineTabs';
import React, { useMemo, useState, useEffect } from 'react';
import { useBookingFormStore } from '../../stores/bookingFormStore';
import { formatDateToDisplay, formatDateToISO } from '@/app/[locale]/(shared)/utils/date-utils';
import { DailyAddOns } from './DailyAddOns';

const BookingAddOns = () => {
  // --- State and Store Hooks ---

  // Get the entire map of day-specific data from the store.
  // This will trigger re-renders if days are added or removed.
  const dailyData = useBookingFormStore(state => state.dailyData);
  
  // Local state to manage which tab is currently active.
  const [activeTabId, setActiveTabId] = useState<string | null>(null);

  // --- Memoized Tab Generation ---

  const generatedTabs = useMemo((): UnderlineTabItem[] => {
    // Get the dates (keys of the dailyData object), sort them, and map to tab objects.
    return Object.keys(dailyData)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
      .map(dateStr => {
        const date = new Date(dateStr);
        return {
          id: dateStr,
          label: formatDateToDisplay(date),
          // The content for each tab is our smart DailyAddOns component.
          // We pass it the specific date it needs to render.
          content: <DailyAddOns date={date} />,
        };
      });
  }, [dailyData]);

  // --- Effect to set the initial active tab ---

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

  // --- Event Handler ---

  const handleTabChange = (index: number, tabId: string) => {
    setActiveTabId(tabId);
  };

  // --- Render Logic ---

  if (generatedTabs.length === 0) {
    return <div>Please select a date in the previous step to add extras.</div>;
  }

  // If there's only one day selected, we don't need tabs.
  // Just render the DailyAddOns component directly for a cleaner UI.
  if (generatedTabs.length === 1) {
    const singleDate = new Date(generatedTabs[0].id);
    return <DailyAddOns date={singleDate} />;
  }

  // If there are multiple days, render the full tabbed interface.
  return (
    <div>
      <UnderlineTabs
        tabs={generatedTabs}
        activeIndex={activeTabIndex}
        onTabChange={handleTabChange}
      />
    </div>
  );
};

export default BookingAddOns;