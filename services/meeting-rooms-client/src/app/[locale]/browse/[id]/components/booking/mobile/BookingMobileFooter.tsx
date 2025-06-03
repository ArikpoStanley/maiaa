import { Button } from '@/app/[locale]/(shared)/components/Button';
import { LoadingButton } from '@/app/[locale]/(shared)/components/LoadingButton';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface BookingMobileFooter {
  closeModal: () => void;
  submitForm: () => void;
}

const BookingMobileFooter = ({ closeModal, submitForm }: BookingMobileFooter) => {
  const { t } = useTranslation();

  return (
    <div className="py-3 pl-6 pr-4 border-t h-[72px] bg-white">
      <div className="flex justify-between  items-center gap-4">
        <Button
          className=" tablet:flex"
          onClick={closeModal}
          label={t('browse:booking.goBack')}
          buttonType="secondary"
        />
        <LoadingButton
          onClick={submitForm}
          buttonType="primary"
          label={t('browse:details.sendRequest')}
          iconSuffix
          isLoading={false}
        />
      </div>
    </div>
  );
};

export default BookingMobileFooter;
