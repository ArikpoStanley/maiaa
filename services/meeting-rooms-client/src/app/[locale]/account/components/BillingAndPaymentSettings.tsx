import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '../../(shared)/components/Input';
import { OutlineButton } from '../../(shared)/components/search/OutlineButton';
import { LoadingButton } from '../../(shared)/components/LoadingButton';
import { Button } from '../../(shared)/components/Button';
import BookingStartTime from '../../browse/[id]/components/booking/BookingStartTime';

const BillingAndPaymentSettings = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="space-y-4">
        <div className="font-medium text-body-md text-strong">{t('account:form.billingAndPayments.creditCards')}</div>

        <div>
          <Input
            label={t('account:form.billingAndPayments.cardholdersName')}
            type={'text'}
            name={'cardHolderName'}
            id={'cardHolderName'}
          />
        </div>

        <div>
          <Input
            label={t('account:form.billingAndPayments.cardNumber')}
            type={'text'}
            name={'cardNumber'}
            id={'cardNumber'}
          />
        </div>

        <div className="flex justify-end ">
          <OutlineButton
            className={` text-body-sm font-medium !py-2.5 !px-4 `}
            label={t('account:form.billingAndPayments.addPaymentMethod')}
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="text-strong font-medium text-body-md">
          {t('account:form.billingAndPayments.billingAddress')}
        </div>

        <div>
          <BookingStartTime defaultText={'Denmark'} label={t('account:form.billingAndPayments.country')} />
        </div>

        <div>
          <Input label={t('account:form.billingAndPayments.city')} type={'text'} name={'city'} id={'city'} />
        </div>
        <div>
          <Input label={t('account:form.billingAndPayments.vat')} type={'text'} name={'vat'} id={'vat'} />
        </div>
      </div>

      <div className="pt-8 flex justify-end">
        <Button buttonType="primary" size="xs" label={t('account:form.billingAndPayments.save')} iconSuffix />
      </div>
    </div>
  );
};

export default BillingAndPaymentSettings;
