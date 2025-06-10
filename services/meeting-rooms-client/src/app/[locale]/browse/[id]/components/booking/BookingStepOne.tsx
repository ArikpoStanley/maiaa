'use client';

import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import { BookingEventDateInput } from './BookingEventDateInput';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import { Checkbox } from '@/app/[locale]/(shared)/components/Checkbox';
import { DailyBookingDetails } from './DailyBookingDetails';
import { UnderlineTabs, Tab as UnderlineTabItem } from '@/app/[locale]/(shared)/components/UnderlineTabs';
import { useTranslation } from 'react-i18next';
import { addDays, formatDateToDisplay, formatDateToISO } from '@/app/[locale]/(shared)/utils/date-utils';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { useBookingFormStore } from '../../stores/bookingFormStore';
import { useMeetingRoomStore } from '../../../stores/useMeetingRoomStore';

const BookingStepOne = () => {
  const [bookingIsOnBehalfOfAnother, setBookingIsOnBehalfOfAnother] = useState(false);
  const [currentDayOffset, setCurrentDayOffset] = useState<number | null>(null);
  const { t } = useTranslation();

  const additionalInfo = useBookingFormStore(state => state.additionalInfo);
  const updateAdditionalInfo = useBookingFormStore(state => state.updateAdditionalInfo);
  const initializeDays = useBookingFormStore(state => state.initializeDays);
  const meetingRoom = useMeetingRoomStore(state => state.meetingRoom);

  console.log(additionalInfo)

  const {
    location,
    searchLocationInput,
    activeColumn,
    availableNeighborhoods,
    date: dateFromSearch,
    numberOfGuests: numberOfGuestsFromSearch
  } = useContext(SearchContext);

  const [currentBaseDate, setCurrentBaseDate] = useState<Date>(dateFromSearch ?? new Date());
  const [activeDetailedDate, setActiveDetailedDate] = useState<Date>(currentBaseDate);

  const handleBookingDateChange = (newDateDetails: { baseDate: Date; offset: number | null }) => {
    setCurrentBaseDate(newDateDetails.baseDate);
    setCurrentDayOffset(newDateDetails.offset);
    setActiveDetailedDate(newDateDetails.baseDate);
  };

  const isMultiDaySelection = currentDayOffset !== null && currentDayOffset > 0;

  const allSelectedDates = useMemo(() => {
    const dates: Date[] = [];
    const numberOfDays = (currentDayOffset ?? 0) + 1;
    for (let i = 0; i < numberOfDays; i++) {
      dates.push(addDays(currentBaseDate, i));
    }
    return dates;
  }, [currentBaseDate, currentDayOffset]);

  useEffect(() => {
    const dateStrings = allSelectedDates.map(date => formatDateToISO(date));
    initializeDays(dateStrings);
  }, [allSelectedDates, initializeDays]);

  const generatedTabs = useMemo((): UnderlineTabItem[] => {
    if (!isMultiDaySelection) {
      return [];
    }

    return allSelectedDates.map(dateForTab => ({
      id: formatDateToISO(dateForTab),
      label: formatDateToDisplay(dateForTab),
      content: <DailyBookingDetails date={dateForTab} isMultiDaySelection={isMultiDaySelection} />
    }));
  }, [allSelectedDates, isMultiDaySelection]);

  const handleTabSelectionChange = (index: number, tabId: string) => {
    const newActiveDate = new Date(tabId);
    if (!isNaN(newActiveDate.getTime())) {
      setActiveDetailedDate(newActiveDate);
    }
  };

  const activeTabIndexForTabs = useMemo(() => {
    if (!isMultiDaySelection) return 0;
    const activeDateStr = formatDateToISO(activeDetailedDate);
    const index = generatedTabs.findIndex(tab => tab.id === activeDateStr);
    return index >= 0 ? index : 0;
  }, [activeDetailedDate, generatedTabs, isMultiDaySelection]);

  return (
    <>
      <div className="flex flex-col tablet:flex-row gap-4 items-start self-stretch ">
        <div className="h-[228.53px] w-full tablet:w-[157px] tablet:h-[104px] rounded-sm ">
          {/*  eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/background.webp" alt="map" className="w-full rounded-sm h-full object-cover" />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <div className="grow shrink-0 basis-0 flex items-start gap-2 self-stretch">
            <div className="flex flex-col tablet:flex-row justify-between items-start w-full">
              <div>
                <h6 className="text-strong text-body-md font-semibold mb-1 ">{meetingRoom?.title}</h6>
                <div className="text-body-sm font-normal text-default ">
                  {meetingRoom?.primaryLocation.neighborhood}, {meetingRoom?.primaryLocation.city}
                </div>
              </div>

              <div className="text-strong text-right text-body-md mt-2 tablet:mt-0 font-semibold">2.000,00 DKK</div>
            </div>
          </div>
          <div className="">
            <div className="flex p-2 items-center gap-2 self-stretch w-full bg-slate-50 rounded-full  ">
              <Avatar src="/icons/avatar.svg" className={`cursor-pointer shrink-0`} size="sm" />

              <div className="grow w-full text-body-sm text-strong flex-1">
                {t('browse:booking.hostedBy')} {meetingRoom?.host.name}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h6 className="text-body-md font-semibold text-strong mb-6">{t('browse:booking.eventDetails')}</h6>

        <div className="space-y-4">
          <div>
            <BookingEventDateInput
              label={t('browse:booking.when')}
              name={'eventDay'}
              id={'eventDay'}
              baseDate={currentBaseDate}
              currentOffset={currentDayOffset}
              onDateChange={handleBookingDateChange}
            />
          </div>

          <div>
            {isMultiDaySelection && generatedTabs.length > 0 && (
              <UnderlineTabs
                tabs={generatedTabs}
                activeIndex={activeTabIndexForTabs}
                onTabChange={handleTabSelectionChange}
              />
            )}
          </div>
        </div>

        {!isMultiDaySelection && (
          <DailyBookingDetails date={activeDetailedDate} isMultiDaySelection={isMultiDaySelection} />
        )}

        <div className="my-8">
          <h6 className="text-body-md font-semibold text-strong mb-6">{t('browse:booking.additionalInfo')}</h6>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <Input
                label={t('browse:booking.company')}
                type={'text'}
                name={'company'}
                id={'company'}
                value={additionalInfo.company}
                onChange={e => updateAdditionalInfo('company', e.target.value)}
              />
            </div>

            <div>
              <Input
                label={t('browse:booking.contactNo')}
                type={'text'}
                name={'contactNumber'}
                id={'contactNumber'}
                value={additionalInfo.contactNumber}
                onChange={e => updateAdditionalInfo('contactNumber', e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="mt-8 mb-6">
              <Checkbox
                id="bookingIsOnBehalfOfAnotherCheckbox"
                checked={additionalInfo.bookingOnBehalf}
                onChange={e => updateAdditionalInfo('bookingOnBehalf', e.target.checked)}
                label={t('browse:booking.bookingOnBehalf')}
              />
            </div>

            {additionalInfo.bookingOnBehalf && (
              <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6">
                <div>
                  <Input
                    label={t('browse:booking.firstName')}
                    type={'text'}
                    name={'firstName'}
                    id={'firstName'}
                    value={additionalInfo.firstName}
                    onChange={e => updateAdditionalInfo('firstName', e.target.value)}
                  />
                </div>

                <div>
                  <Input
                    label={t('browse:booking.lastName')}
                    type={'text'}
                    name={'lastName'}
                    id={'lastName'}
                    value={additionalInfo.lastName}
                    onChange={e => updateAdditionalInfo('lastName', e.target.value)}
                  />
                </div>

                <div>
                  <Input
                    label={t('browse:booking.company')}
                    type={'text'}
                    name={'company'}
                    id={'company'}
                    value={additionalInfo.onBehalfContactNumber}
                    onChange={e => updateAdditionalInfo('onBehalfContactNumber', e.target.value)}
                  />
                </div>

                <div>
                  <Input
                    label={t('browse:booking.phoneNo')}
                    type={'text'}
                    name={'phoneNumber'}
                    id={'phoneNumber'}
                    value={additionalInfo.onBehalfPhoneNumber}
                    onChange={e => updateAdditionalInfo('onBehalfPhoneNumber', e.target.value)}
                  />
                </div>

                <div className="tablet:col-span-2">
                  <Input
                    label={t('browse:booking.email')}
                    type={'text'}
                    name={'email'}
                    id={'email'}
                    value={additionalInfo.onBehalfEmail}
                    onChange={e => updateAdditionalInfo('onBehalfEmail', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingStepOne;
