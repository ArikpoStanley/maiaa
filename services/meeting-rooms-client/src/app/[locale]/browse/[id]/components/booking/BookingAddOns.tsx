import { UnderlineTabs } from '@/app/[locale]/(shared)/components/UnderlineTabs';
import React from 'react';
import { useTranslation } from 'react-i18next';
import ExtrasCard from './ExtrasCard';
import Textarea from '@/app/[locale]/(shared)/components/Textarea';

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

  return (
    <div>
      <UnderlineTabs
        tabs={exampleDays}
        activeIndex={0}
        // activeIndex={activeTabIndexForTabs}
        // onTabChange={handleTabSelectionChange}
      />

      <div className="mt-8">
        <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.experiences')}</h6>

        <ExtrasCard
          title="Tour of Carlsberg Byen"
          description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris."
          price="220 DKK"
          img="/experience-1.png"
        />
      </div>

      <div className="mt-8">
        <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.addOns')}</h6>

        <div className="space-y-4 mb-8">
          <ExtrasCard
            title="Morning breakfast"
            description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique"
            price="25 DKK"
            img="/add-on-1.png"
          />

          <ExtrasCard
            title="Big breakfast"
            description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique"
            price="25 DKK"
            img="/add-on-2.png"
          />

          <ExtrasCard
            title="Fruit"
            description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique"
            price="25 DKK"
            img="/add-on-3.png"
          />
          
          <ExtrasCard
            title="Afternoon coffee"
            description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique"
            price="25 DKK"
            img="/add-on-4.png"
          />
        </div>

        <div>
            <Textarea placeholder={t('browse:booking.commentsOrSpecialRequests')} />
        </div>
      </div>
    </div>
  );
};

export default BookingAddOns;
