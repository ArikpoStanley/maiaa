import { UnderlineTabs } from '@/app/[locale]/(shared)/components/UnderlineTabs';
import React from 'react';
import { useTranslation } from 'react-i18next';
import ExtrasCard from './ExtrasCard';
import Textarea from '@/app/[locale]/(shared)/components/Textarea';
import { useMeetingRoomStore } from '../../../stores/useMeetingRoomStore';

const exampleDays = [
  {
    id: '1',
    label: 'Saturday, May 31',
    content: <></>
  },
  {
    id: '2',
    label: 'Sunday, June 1',
    content: <></>
  }
];

const BookingAddOns = () => {
  const { t } = useTranslation();

  const meetingRoom = useMeetingRoomStore(state => state.meetingRoom);

  if (!meetingRoom) {
    return <></>;
  }

  return (
    <div>
      <UnderlineTabs
        tabs={exampleDays}
        activeIndex={0}
        // activeIndex={activeTabIndexForTabs}
        // onTabChange={handleTabSelectionChange}
      />

      {meetingRoom.venueOffers.length && (
        <div className="mt-8">
          <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.experiences')}</h6>

          <div className="space-y-4">
            {meetingRoom.venueOffers.map(offer => (
              <ExtrasCard
                key={offer.id}
                title={offer.name}
                description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris."
                price="220 DKK"
                img="/experience-1.png"
              />
            ))}
          </div>
        </div>
      )}

      {meetingRoom.addOns.length && (
        <div className="mt-8">
          <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.addOns')}</h6>

          <div className="space-y-4">
            {meetingRoom.addOns.map(addOn => (
              <div className="" key={addOn.id}>
                <ExtrasCard
                  title={addOn.name}
                  description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique"
                  price={`${addOn.pricingPlan.amount} ${addOn.pricingPlan.currency}`}
                  img={'/add-on-1.png'}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <Textarea placeholder={t('browse:booking.commentsOrSpecialRequests')} />
      </div>
    </div>
  );
};

export default BookingAddOns;
