import React, { useMemo, useState } from 'react';
import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import { BookingEventDateInput } from './BookingEventDateInput';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import { Checkbox } from '@/app/[locale]/(shared)/components/Checkbox';
import { DailyBookingDetails } from './DailyBookingDetails';
import { UnderlineTabs, Tab as UnderlineTabItem } from '@/app/[locale]/(shared)/components/UnderlineTabs';
import { useTranslation } from 'react-i18next';
import { addDays, formatDateToDisplay } from '@/app/[locale]/(shared)/utils/date-utils';

const BookingStepOne = () => {
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [bookingIsOnBehalfOfAnother, setBookingIsOnBehalfOfAnother] = useState(false);
  const [currentBaseDate, setCurrentBaseDate] = useState<Date>(new Date());
  const [currentDayOffset, setCurrentDayOffset] = useState<number | null>(null);
  const [activeDateInTabs, setActiveDateInTabs] = useState<Date>(currentBaseDate);
  const { t } = useTranslation();

  const [activeDetailedDate, setActiveDetailedDate] = useState<Date>(currentBaseDate);

  const handleBookingDateChange = (newDateDetails: { baseDate: Date; offset: number | null }) => {
    setCurrentBaseDate(newDateDetails.baseDate);
    setCurrentDayOffset(newDateDetails.offset);

    setActiveDateInTabs(newDateDetails.baseDate);
    setActiveDetailedDate(newDateDetails.baseDate);
  };

  const isMultiDaySelection = currentDayOffset !== null && currentDayOffset > 0;

  const generatedTabs = useMemo((): UnderlineTabItem[] => {
    if (!isMultiDaySelection) {
      return [];
    }

    const tabs: UnderlineTabItem[] = [];
    const startDateForTabs = currentBaseDate;

    const numberOfDaysInTabs = currentDayOffset !== null ? currentDayOffset + 1 : 0;

    for (let i = 0; i < numberOfDaysInTabs; i++) {
      const dateForTab = addDays(startDateForTabs, i);
      const dateId = dateForTab.toISOString().split('T')[0];
      tabs.push({
        id: dateId,
        label: formatDateToDisplay(dateForTab),
        content: <></>
      });
    }
    return tabs;
  }, [currentBaseDate, currentDayOffset, isMultiDaySelection]);

  const handleTabSelectionChange = (index: number, tabId: string) => {
    const newActiveDate = new Date(tabId);
    if (!isNaN(newActiveDate.getTime())) {
      setActiveDateInTabs(newActiveDate);
      setActiveDetailedDate(newActiveDate);
    }
  };

  const activeTabIndexForTabs = useMemo(() => {
    if (!isMultiDaySelection || !activeDateInTabs || generatedTabs.length === 0) return 0;
    const activeDateStr = activeDateInTabs.toISOString().split('T')[0];
    const index = generatedTabs.findIndex(tab => tab.id === activeDateStr);
    return index >= 0 ? index : 0;
  }, [activeDateInTabs, generatedTabs, isMultiDaySelection]);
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
                <h6 className="text-strong text-body-md font-semibold mb-1 ">Nice meeting room</h6>
                <div className="text-body-sm font-normal text-default ">Vestebro, Copenhagen</div>
              </div>

              <div className="text-strong text-right text-body-md mt-2 tablet:mt-0 font-semibold">2.000,00 DKK</div>
            </div>
          </div>
          <div className="">
            <div className="flex p-2 items-center gap-2 self-stretch w-full bg-slate-50 rounded-full  ">
              <Avatar src="/icons/avatar.svg" className={`cursor-pointer shrink-0`} size="sm" />

              <div className="grow w-full text-body-sm text-strong flex-1">
                {t('browse:booking.hostedBy')}
                {' '}Jane Austin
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

        <DailyBookingDetails
          date={activeDetailedDate}
          numberOfGuests={numberOfGuests}
          isMultiDaySelection={isMultiDaySelection}
          onNumberOfGuestsChange={setNumberOfGuests}
        />

        <div className='my-8'>
          <h6 className="text-body-md font-semibold text-strong mb-6">{t('browse:booking.additionalInfo')}</h6>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <Input label={t('browse:booking.company')} type={'text'} name={'company'} id={'company'} />
            </div>

            <div>
              <Input label={t('browse:booking.contactNo')} type={'text'} name={'contactNumber'} id={'contactNumber'} />
            </div>
          </div>

          <div>
            <div className="mt-8 mb-6">
              <Checkbox
                id="bookingIsOnBehalfOfAnotherCheckbox"
                checked={bookingIsOnBehalfOfAnother}
                onChange={e => setBookingIsOnBehalfOfAnother(e.target.checked)}
                label={t('browse:booking.bookingOnBehalf')}
              />
            </div>

            {bookingIsOnBehalfOfAnother && (
              <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6">
                <div>
                  <Input label={t('browse:booking.firstName')} type={'text'} name={'firstName'} id={'firstName'} />
                </div>

                <div>
                  <Input label={t('browse:booking.lastName')} type={'text'} name={'lastName'} id={'lastName'} />
                </div>

                <div>
                  <Input label={t('browse:booking.contactNo')} type={'text'} name={'company'} id={'company'} />
                </div>

                <div>
                  <Input label={t('browse:booking.phoneNo')} type={'text'} name={'phoneNumber'} id={'phoneNumber'} />
                </div>

                <div className="tablet:col-span-2">
                  <Input label={t('browse:booking.email')} type={'text'} name={'email'} id={'email'} />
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
