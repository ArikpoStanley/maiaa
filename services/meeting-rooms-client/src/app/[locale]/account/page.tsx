'use client'

import React from 'react';
import { HeaderDark } from '../(shared)/components/DarkHeader';
import { useTranslation } from 'react-i18next';
import AccountSettings from './components/AccountSettings';

const AccountPage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <HeaderDark hideSearch />

      <div className='px-5 desktop:px-0 tablet:max-w-[864px] mx-auto pt-12 pb-[126px] '>
        <h6 className='text-display-sm leading-[28px] text-strong font-normal mb-8 '>
           {t('account:form.yourAccount')}
        </h6>

        <AccountSettings />
      </div>

    </div>
  );
};

export default AccountPage;
