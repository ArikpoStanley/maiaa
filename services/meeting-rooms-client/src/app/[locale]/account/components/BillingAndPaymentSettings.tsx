import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '../../(shared)/components/Input';
import { OutlineButton } from '../../(shared)/components/search/OutlineButton';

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

        <div>
          <OutlineButton
            className={` text-body-sm font-medium !py-2.5 !px-4 `}
            label={t('account:form.basicInformation.uploadNewPicture')}
          />
        </div>
      </div>
    </div>
  );
};

export default BillingAndPaymentSettings;
