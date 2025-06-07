import React from 'react';
import { useTranslation } from 'react-i18next';
import InfoLabelAndValue from '../InfoLabelAndValue';
import EventDetailsForDay from './EventDetailsForDay';
import CancellationPolicySection from '../CancellationPolicySection';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';

const dummyDays = [
  {
    day: 1,
    guests: 8,
    eventType: 'Brainstorming',
    comments: 'Need the tour to be in English. All guests are vegetarians, dairy and soy-free.',
    experiences: [
      {
        experienceName: 'Tour of Carlsberg Byen',
        frequency: 8
      }
    ],
    addOns: [
      {
        addOnName: 'Morning breakfast',
        frequency: 8
      },
      {
        addOnName: 'Fruit',
        frequency: 8
      },
      {
        addOnName: 'Afternoon coffee',
        frequency: 8
      }
    ]
  },
  {
    day: 2,
    guests: 8,
    eventType: 'Workshop',
    comments: 'Today we have 2 vegans and the rest meat eaters.',
    addOns: [
      {
        addOnName: 'Morning breakfast',
        frequency: 8
      },
      {
        addOnName: 'Fruit',
        frequency: 12
      },
      {
        addOnName: 'Afternoon coffee',
        frequency: 8
      }
    ]
  }
];

const ReviewAndConfirmDesktop = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <div>
      {isMobile ? (
        <div className="flex flex-col gap-4 items-start self-stretch mb-8 ">
          <div className="h-[228.535px] w-full tablet:w-[185px] tablet:h-[104px] rounded-sm ">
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
              <div className="flex p-2 items-center gap-2 self-stretch w-full bg-[#f8fafc] rounded-full  ">
                <Avatar src="/icons/avatar.svg" className={`cursor-pointer shrink-0`} size="sm" />

                <div className="grow w-full text-body-sm text-strong flex-1">
                  {t('browse:booking.hostedBy')} Jane Austin
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <h3 className="text-strong text-display-xs leading-6 font-semibold mb-8">
          {t('browse:booking.reviewAndConfirm')}
        </h3>
      )}

      <div>
        <div className="space-y-4">
          <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.bookingFor')}</h6>
          <InfoLabelAndValue label={t('browse:booking.name')} value={'Jesper Vestergard'} />

          <div className="grid grid-cols-2 gap-10">
            <InfoLabelAndValue label={t('browse:booking.company')} value={'Artificial AS.'} />

            <InfoLabelAndValue label={t('browse:booking.phoneNo')} value={'+45 48 09 50 05'} />
          </div>
          <InfoLabelAndValue label={t('browse:booking.email')} value={'jensen.christiansen@artifact.as'} />
        </div>

        <div className="space-y-4 mt-6">
          <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.eventDetails')}</h6>

          <InfoLabelAndValue
            label={t('browse:booking.comments.label')}
            value={'We need a white board set up for half of the day. Pencils on every desk please.'}
          />
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {dummyDays.map(day => (
          <EventDetailsForDay
            key={day.day}
            addOns={day.addOns}
            comments={day.comments}
            guests={day.guests}
            day={day.day}
            experiences={day.experiences || []}
            eventType={day.eventType}
          />
        ))}

        <CancellationPolicySection policyType="Flexible" />
      </div>
    </div>
  );
};

export default ReviewAndConfirmDesktop;
