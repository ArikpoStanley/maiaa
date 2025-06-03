import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import BasicInformationSettings from './BasicInformationSettings';
import LoginAndSecuritySettings from './LoginAndSecuritySettings';
import BillingAndPaymentSettings from './BillingAndPaymentSettings';
import NotificationsSettings from './NotificationsSettings';

interface SettingsType {
  type: string;
  title: string;
  content: React.ReactElement;
}

const AccountSettings = () => {
  const { t } = useTranslation();

  const settingsMenu: SettingsType[] = [
    {
      type: 'basic_info',
      title: t('account:form.basicInformation.title'),
      content: <BasicInformationSettings />
    },
    {
      type: 'login_and_security',
      title: t('account:form.loginAndSecurity.title'),
      content: <LoginAndSecuritySettings />
    },
    {
      type: 'billing_and_payments',
      title: t('account:form.billingAndPayments.title'),
      content: <BillingAndPaymentSettings />
    },
    {
      type: 'notifications',
      title: t('account:form.notifications.title'),
      content: <NotificationsSettings />
    }
  ];

  const [currentMenu, setCurrentMenu] = useState<SettingsType>(settingsMenu[0]);

  return (
    <div className="flex gap-6 justify-between items-start">
      <div className="w-[272px] shrink-0 space-y-6">
        {settingsMenu.map(setting => (
          <div
            key={setting.type}
            className={`${currentMenu.type === setting.type ? 'text-body-xl font-semibold' : 'text-body-md'} text-strong cursor-pointer`}
            onClick={() => setCurrentMenu(setting)}
          >
            {setting.title}
          </div>
        ))}
      </div>

      <div className='flex-1'>{currentMenu.content}</div>
    </div>
  );
};

export default AccountSettings;
