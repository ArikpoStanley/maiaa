'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import ExtrasCard from './ExtrasCard';
import Textarea from '@/app/[locale]/(shared)/components/Textarea';
import { useMeetingRoomStore } from '../../../stores/useMeetingRoomStore';
import { useBookingFormStore } from '../../stores/bookingFormStore';
import { formatDateToISO } from '@/app/[locale]/(shared)/utils/date-utils';

interface DailyAddOnsProps {
  date: Date;
}

export const DailyAddOns: React.FC<DailyAddOnsProps> = ({ date }) => {
  const { t } = useTranslation();
  const dateId = formatDateToISO(date);
  const meetingRoom = useMeetingRoomStore(state => state.meetingRoom);

  const dayData = useBookingFormStore(state => state.getDayData(dateId));

  const updateDailyDetail = useBookingFormStore(state => state.updateDailyDetail);
  const setExtraQuantity = useBookingFormStore(state => state.setExtraQuantity);

  if (!meetingRoom || !dayData) {
    return null;
  }

  return (
    <div className="pt-8">
      {meetingRoom.venueOffers.length > 0 && (
        <div>
          <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.experiences')}</h6>
          <div className="space-y-4">
            {meetingRoom.venueOffers.map(offer => {
              const quantity = dayData.selectedExperiences[offer.id] ?? 0;
              return (
                <ExtrasCard
                  key={offer.id}
                  title={offer.name}
                  description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique. Laoreet massa urna dui leo curabitur pharetra sit mauris."
                  price="220 DKK"
                  img="/experience-1.png"
                  quantity={quantity}
                  onQuantityChange={newQuantity => setExtraQuantity(dateId, 'experience', offer.id, newQuantity)}
                />
              );
            })}
          </div>
        </div>
      )}

      {meetingRoom.addOns.length > 0 && (
        <div className="mt-8">
          <h6 className="text-strong text-body-md font-semibold mb-4">{t('browse:booking.addOns')}</h6>
          <div className="space-y-4">
            {meetingRoom.addOns.map(addOn => {
              const quantity = dayData.selectedAddOns[addOn.id] ?? 0;
              return (
                <ExtrasCard
                  key={addOn.id}
                  title={addOn.name}
                  description="Lorem ipsum dolor sit amet consectetur. Ut velit tortor adipiscing ullamcorper condimentum convallis tristique"
                  price={`${addOn.pricingPlan.amount} ${addOn.pricingPlan.currency}`}
                  img="/add-on-1.png"
                  quantity={quantity}
                  onQuantityChange={newQuantity => setExtraQuantity(dateId, 'addOn', addOn.id, newQuantity)}
                />
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-8">
        <Textarea
          placeholder={t('browse:booking.commentsOrSpecialRequests')}
          value={dayData.specialRequests}
          onChange={e => updateDailyDetail(dateId, 'specialRequests', e.target.value)}
        />
      </div>
    </div>
  );
};
