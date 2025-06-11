import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import React from 'react';
import { useTranslation } from 'react-i18next';
import DayPricingSummary from '../DayPricingSummary';
import { useMeetingRoomStore } from '@/app/[locale]/browse/stores/useMeetingRoomStore';

const dummySummary = [
  {
    day: 1,
    venue: {
      type: 'Half-day (4 hours)',
      cost: 2000
    },
    experiences: [
      {
        experienceName: 'Tour around Carlsberg Byen',
        frequency: 8,
        cost: 240
      }
    ],
    addOns: [
      {
        addOnName: 'Morning breakfast',
        frequency: 8,
        cost: 300
      }
    ]
  },
  {
    day: 2,
    venue: {
      type: 'Full-day (8 hours)',
      cost: 12000
    },
    experiences: [
      {
        experienceName: 'Tour around Carlsberg Byen',
        frequency: 8,
        cost: 240
      }
    ],
    addOns: []
  }
];

const DetailsAndPricingSummary = ({ isMobile = false }: { isMobile?: boolean }) => {
  const { t } = useTranslation();

  const meetingRoom = useMeetingRoomStore(state => state.meetingRoom);

  const vatRate = meetingRoom?.vatInfo?.vatRate ?? 0;
  const vatAppliesTo = meetingRoom?.vatInfo?.vatAppliesTo ?? 'none';

  const bookingSubtotal = dummySummary.reduce((total, day) => {
    const dayVenueCost = day.venue.cost;
    const dayExperiencesCost = day.experiences?.reduce((acc, exp) => acc + exp.cost, 0) ?? 0;
    const dayAddOnsCost = day.addOns?.reduce((acc, addOn) => acc + addOn.cost, 0) ?? 0;
    return total + dayVenueCost + dayExperiencesCost + dayAddOnsCost;
  }, 0);

  let vatLiableAmount = 0;
  let vatExemptAmount = 0;

  switch (vatAppliesTo) {
    case 'all':
      vatLiableAmount = bookingSubtotal;
      vatExemptAmount = 0;
      break;

    case 'required':
      const { liable, exempt } = dummySummary.reduce(
        (totals, day) => {
          const totalCostForDay =
            day.venue.cost +
            (day.experiences?.reduce((acc, exp) => acc + exp.cost, 0) ?? 0) +
            (day.addOns?.reduce((acc, addOn) => acc + addOn.cost, 0) ?? 0);

          if (day.addOns && day.addOns.length > 0) {
            totals.liable += totalCostForDay;
          } else {
            totals.exempt += totalCostForDay;
          }
          return totals;
        },
        { liable: 0, exempt: 0 }
      );
      vatLiableAmount = liable;
      vatExemptAmount = exempt;
      break;

    case 'none':
    default:
      vatLiableAmount = 0;
      vatExemptAmount = bookingSubtotal;
      break;
  }

  const calculatedVatAmount = vatLiableAmount * vatRate;
  const totalAmount = bookingSubtotal + calculatedVatAmount;

  const formatCurrency = (value: number) => {
    return `${Math.round(value).toLocaleString('de-DE')} DKK`;
  };

  return (
    <>
      {!isMobile && (
        <div className="flex flex-col gap-4 items-start self-stretch ">
          <div className="h-[228.535px] w-full tablet:w-[176px] tablet:h-[117px] rounded-sm ">
            {/*  eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/background.webp" alt="map" className="w-full rounded-sm h-full object-cover" />
          </div>

          <div className="flex flex-col gap-2 w-full">
            <div className="grow shrink-0 basis-0 flex items-start gap-2 self-stretch">
              <div className="flex flex-col tablet:flex-row justify-between items-start w-full">
                <div>
                  <h6 className="text-strong text-body-sm font-semibold mb-1 ">{meetingRoom?.title}</h6>
                  <div className="text-body-sm font-normal text-default ">{meetingRoom?.primaryLocation.neighborhood}, {meetingRoom?.primaryLocation.city}</div>
                </div>
              </div>
            </div>
            <div className="">
              <div className="flex p-2 items-center gap-2 self-stretch w-full bg-white rounded-full  ">
                <Avatar src="/icons/avatar.svg" className={`cursor-pointer shrink-0`} size="sm" />

                <div className="grow w-full text-body-sm text-strong flex-1">
                  {t('browse:booking.hostedBy')} {meetingRoom?.host.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="">
        {!isMobile && (
          <h5 className="mt-6 font-semibold text-body-md text-strong">{t('browse:booking.pricingSummary')}</h5>
        )}

        {dummySummary.map((daySummary, index) => (
          <DayPricingSummary
            day={daySummary.day}
            venue={daySummary.venue}
            addOns={daySummary.addOns}
            experiences={daySummary.experiences}
            key={daySummary.day}
            totalDays={dummySummary.length}
            index={index}
          />
        ))}

        {dummySummary.length > 0 && (
          <div className={`${dummySummary.length > 1 && 'pt-6'} `}>
            {dummySummary.length === 1 && <div className={`my-3 h-px bg-nebula-100 `} />}
            <div className="flex justify-between text-body-sm mb-2 text-strong">
              <div>{t('browse:booking.bookingSubtotal')}</div>
              <div className="text-right">{formatCurrency(bookingSubtotal)}</div>
            </div>

            {vatAppliesTo === 'required' && vatLiableAmount > 0 && (
              <>
                <div className={`mt-1 mb-3 h-px bg-nebula-100 `} />
                <div className="flex justify-between text-body-sm mb-2 text-strong">
                  <div>{t('browse:booking.vatExemptAmount')}</div>
                  <div className="text-right">{formatCurrency(vatExemptAmount)}</div>
                </div>
                <div className="flex justify-between text-body-sm mb-2 text-strong">
                  <div>{t('browse:booking.vatLiableAmount')}</div>
                  <div className="text-right">{formatCurrency(vatLiableAmount)}</div>
                </div>
              </>
            )}

            <div className="flex justify-between text-body-sm mb-2 text-strong">
              <div>VAT ({vatRate * 100}%)</div>
              <div className="text-right">{formatCurrency(calculatedVatAmount)}</div>
            </div>
            <div className={`my-3 h-px bg-nebula-100 `} />

            <div className="flex justify-between text-body-md font-medium text-strong">
              <div>Total</div>
              <div className="text-right">{formatCurrency(totalAmount)}</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DetailsAndPricingSummary;