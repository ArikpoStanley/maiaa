import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import React from 'react';
import { useTranslation } from 'react-i18next';
import DayPricingSummary from '../DayPricingSummary';

const dummySummary = [
  {
    day: 1,
    venue: {
      type: 'Half-day (4 hours)',
      cost: '6.080 DKK'
    },
    experiences: [
      {
        experienceName: 'Tour around Carlsberg Byen',
        frequency: 8,
        cost: '240 DKK'
      }
    ],
    addOns: [
      {
        addOnName: 'Morning breakfast',
        frequency: 8,
        cost: '300 DKK'
      },
      {
        addOnName: 'Fruit',
        frequency: 8,
        cost: '300 DKK'
      },
      {
        addOnName: 'Afternoon coffee',
        frequency: 8,
        cost: '220 DKK'
      }
    ]
  },
  {
    day: 2,
    venue: {
      type: 'Full-day (8 hours)',
      cost: '12.080 DKK'
    },
    experiences: [
      {
        experienceName: 'Tour around Carlsberg Byen',
        frequency: 8,
        cost: '240 DKK'
      }
    ],
    addOns: [
      {
        addOnName: 'Morning breakfast',
        frequency: 8,
        cost: '300 DKK'
      },
      {
        addOnName: 'Fruit',
        frequency: 8,
        cost: '300 DKK'
      },
      {
        addOnName: 'Afternoon coffee',
        frequency: 8,
        cost: '220 DKK'
      }
    ]
  }
];

const DetailsAndPricingSummary = ({ isMobile = false } : { isMobile?: boolean}) => {
  const { t } = useTranslation();

  return (
    <>
        {
          !isMobile && (
            <div className="flex flex-col gap-4 items-start self-stretch ">
              <div className="h-[230px] w-full tablet:w-[185px] tablet:h-[104px] rounded-sm ">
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
          )
        }

      <div className=''>
        {
          !isMobile && (
            <h5 className="mt-6 font-semibold text-body-md text-strong">{t('browse:booking.pricingSummary')}</h5>
          )
        }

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

        <div className="mt-2 space-y-2">
          <div className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
            <div>Subtotal</div>
            <div className='text-right'>81.370 DKK</div>
          </div>
          <div className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
            <div>VAT (25%)</div>
            <div className='text-right'>20.370 DKK</div>
          </div>
          <div className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
            <div>Total</div>
            <div className='text-right'>101.370 DKK</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailsAndPricingSummary;
