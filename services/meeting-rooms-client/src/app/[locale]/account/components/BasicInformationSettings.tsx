/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar } from '../../(shared)/components/Avatar';
import { OutlineButton } from '../../(shared)/components/search/OutlineButton';
import { Input } from '../../(shared)/components/Input';
import { PhoneInput } from '../../(shared)/components/PhoneInput';
import { Country, DEFAULT_COUNTRY } from '../../(shared)/constants/supported-countries';
import { LoadingButton } from '../../(shared)/components/LoadingButton';

const BasicInformationSettings = () => {
  const { t } = useTranslation();
  const [selectedCountry, setSelectedCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <div>
      <div className="space-y-6">
        <div className="font-medium text-body-md text-strong">{t('account:form.basicInformation.nameAndNumber')}</div>

        <div>
          <div className="flex gap-6 items-center">
            <div className="w-20 h-20 relative">
              <img src="/icons/avatar.svg" alt="" className="w-full h-full rounded-full" />

              <img src="/icons/photo-icon.svg" className='absolute bottom-0 right-0' alt="" />
            </div>
            <OutlineButton
              className={` text-body-sm font-medium !py-2.5 !px-4 `}
              label={t('account:form.basicInformation.uploadNewPicture')}
            />
          </div>
        </div>

        <div>
          <Input
            label={t('account:form.basicInformation.firstName')}
            type={'text'}
            name={'accountFirstName'}
            id={'accountFirstName'}
          />
        </div>

        <div>
          <Input
            label={t('account:form.basicInformation.lastName')}
            type={'text'}
            name={'accountLastName'}
            id={'accountLastName'}
          />
        </div>

        <div>
          <PhoneInput
            placeholder={t('authentication:phoneNumber')}
            selectedCountry={selectedCountry}
            name={'phoneNumber'}
            setSelectedCountry={setSelectedCountry}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            // errorMessage={phoneNumberError}
          />
        </div>

        <div className="text-strong text-body-md font-medium">{t('account:form.basicInformation.company')}</div>

        <div>
          <Input
            label={t('account:form.basicInformation.company')}
            type={'text'}
            name={'accountCompany'}
            id={'accountCompany'}
          />
        </div>

        <div>
          <Input
            label={t('account:form.basicInformation.position')}
            type={'text'}
            name={'accountPosition'}
            id={'accountPosition'}
          />
        </div>

        <div>
          <Input
            label={t('account:form.basicInformation.about')}
            type={'text'}
            name={'accountPosition'}
            id={'accountPosition'}
          />
        </div>
      </div>

      <div className="pt-8 flex justify-end">
        <LoadingButton
          // onClick={submitForm}
          buttonType="primary"
          label={t('account:form.basicInformation.saveProfile')}
          iconSuffix
          isLoading={false}
        />
      </div>
    </div>
  );
};

export default BasicInformationSettings;
