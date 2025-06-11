import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '../../(shared)/components/Input';
import { LoadingButton } from '../../(shared)/components/LoadingButton';
import { AltButton } from '../../(shared)/components/AltButton';

const LoginAndSecuritySettings = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="mb-6">
        <div className="font-medium text-body-md text-strong mb-4">{t('account:form.loginAndSecurity.email')}</div>

        <div>
          <Input
            label={t('account:form.loginAndSecurity.email')}
            type={'email'}
            name={'accountEmail'}
            id={'accountEmail'}
          />
        </div>
      </div>

      <div className="mb-8 space-y-4">
        <div className="font-medium text-body-md text-strong mb-4">{t('account:form.loginAndSecurity.password')}</div>

        <div className="">
          <Input
            label={t('account:form.loginAndSecurity.oldPassword')}
            type={'password'}
            name={'accountOldPassword'}
            id={'accountOldPassword'}
          />
        </div>

        <div>
          <Input
            label={t('account:form.loginAndSecurity.newPassword')}
            type={'password'}
            name={'accountOldPassword'}
            id={'accountOldPassword'}
          />
        </div>
      </div>

      <div className="mb-12 flex justify-end">
        <AltButton
          // onClick={submitForm}
          buttonType="primary"
          size='xs'
          label={t('account:form.basicInformation.saveProfile')}
          isLoading={false}
        />
      </div>

      <div className=''>
        <div className="font-medium text-body-md text-strong mb-2">{t('account:form.loginAndSecurity.deleteAccountHeader')}</div>
        <p className='text-default text-body-sm '>
          {t('account:form.loginAndSecurity.deleteAccountContent')}
        </p>

        <div className='mt-8 flex justify-end'>

          <button className='bg-[#EF4444] px-4 py-2.5 rounded-full h-[40px] text-body-sm hover:bg-primary text-white font-medium text-center'>
          {t('account:form.loginAndSecurity.confirmAccountDeletion')}

          </button>

        </div>
      </div>
    </div>
  );
};

export default LoginAndSecuritySettings;
