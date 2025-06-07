import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import React from 'react';
import { useTranslation } from 'react-i18next';
import DayPricingSummary from '../DayPricingSummary';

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
      },
      {
        addOnName: 'Fruit',
        frequency: 8,
        cost: 300
      },
      {
        addOnName: 'Afternoon coffee',
        frequency: 8,
        cost: 220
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
    addOns: [
      {
        addOnName: 'Morning breakfast',
        frequency: 8,
        cost: 300
      },
      {
        addOnName: 'Fruit',
        frequency: 8,
        cost: 300
      },
      {
        addOnName: 'Afternoon coffee',
        frequency: 8,
        cost: 220
      }
    ]
  }
];

const DetailsAndPricingSummary = ({ isMobile = false }: { isMobile?: boolean }) => {
  const { t } = useTranslation();

  const vatRate = 0.25;

  const bookingSubtotal = dummySummary.reduce((acc, day) => {
    const dayVenueCost = day.venue.cost;
    const dayExperiencesCost = day.experiences ? day.experiences.reduce((expAcc, exp) => expAcc + exp.cost, 0) : 0;
    const dayAddOnsCost = day.addOns ? day.addOns.reduce((addOnAcc, addOn) => addOnAcc + addOn.cost, 0) : 0;
    return acc + dayVenueCost + dayExperiencesCost + dayAddOnsCost;
  }, 0);

  const calculatedVatAmount = bookingSubtotal * vatRate;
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
                  <h6 className="text-strong text-body-sm font-semibold mb-1 ">Nice meeting room</h6>
                  <div className="text-body-sm font-normal text-default ">Vestebro, Copenhagen</div>
                </div>
              </div>
            </div>
            <div className="">
              <div className="flex p-2 items-center gap-2 self-stretch w-full bg-white rounded-full  ">
                <Avatar src="/icons/avatar.svg" className={`cursor-pointer shrink-0`} size="sm" />

                <div className="grow w-full text-body-sm text-strong flex-1">
                  {t('browse:booking.hostedBy')} Jane Austin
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
            {dummySummary.length == 1 && <div className={`my-2 h-px bg-nebula-100 `} />}
            <div className="flex justify-between text-body-sm mb-2 text-strong">
              <div>{t('browse:booking.bookingSubtotal')}</div>
              <div className="text-right">{formatCurrency(bookingSubtotal)}</div>
            </div>
            <div className="flex justify-between text-body-sm mb-2 text-strong">
              <div>VAT ({vatRate * 100}%)</div>
              <div className="text-right">{formatCurrency(calculatedVatAmount)}</div>
            </div>
            <div className={`my-2 h-px bg-nebula-100 `} />

            <div className="flex justify-between text-body-md font-medium text-strong">
              <div>Total</div>
              <div className="text-right">{formatCurrency(totalAmount)}</div>
            </div>
          </div>
        )}

        {/* <div className="mt-2 space-y-2">
          <div className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
            <div>Subtotal</div>
            <div className="text-right">81.370 DKK</div>
          </div>
          <div className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
            <div>VAT (25%)</div>
            <div className="text-right">20.370 DKK</div>
          </div>
          <div className="flex justify-between text-body-sm font-medium mb-2 last:mb-0 text-strong">
            <div>Total</div>
            <div className="text-right">101.370 DKK</div>
          </div>
        </div> */}
      </div>
    </>
  );
};

export default DetailsAndPricingSummary;
