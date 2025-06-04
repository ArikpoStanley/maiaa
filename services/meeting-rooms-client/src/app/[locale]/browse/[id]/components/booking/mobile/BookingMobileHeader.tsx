import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';
import React from 'react';
import StepIndicator from '../StepIndicator';
import { useTranslation } from 'react-i18next';
import CloseButton from '@/app/[locale]/(shared)/components/CloseButton';

interface BookingMobileHeaderProps {
  closeModal: () => void;
  bookingFormStep: number;
}

const BookingMobileHeader = ({ closeModal, bookingFormStep }: BookingMobileHeaderProps) => {
  const { t } = useTranslation();

  return (
    <div className=" px-6 fixed top-0 z-40 inset-x-0 h-[64px] bg-white ">
      <div className="flex justify-between items-center h-full ">
        <div className="hidden tablet:block ">
          <CloseButton onClick={closeModal} />
        </div>
        <h5 className="font-semibold text-body-lg text-strong tablet:hidden ">
          {bookingFormStep == 1
            ? t('browse:booking.planYourBooking')
            : bookingFormStep == 2
              ? t('browse:booking.addExtras')
              : bookingFormStep == 3
                ? t('browse:booking.reviewAndConfirm')
                : ''}
        </h5>

        <StepIndicator bookingStep={bookingFormStep} />
      </div>
    </div>
  );
};

export default BookingMobileHeader;
