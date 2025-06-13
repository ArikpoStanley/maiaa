import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '../../(shared)/components/Input';
import { AltButton } from '../../(shared)/components/AltButton';
import ConfirmAccountDeletionModal from './ConfirmAccountDeletionModal';
import { PasswordInput } from '../../(shared)/components/PasswordInput';
import { EmailInput } from './EmailInput';

const LoginAndSecuritySettings = () => {
  const { t } = useTranslation();

  const [confirmAccountDeletionModalOpen, setConfirmAccountDeletionModalOpen] = useState(false);

  const closeAccountDeletionModal = () => {
    setConfirmAccountDeletionModalOpen(false);
  };

  const openAccountDeletionModal = () => {
    setConfirmAccountDeletionModalOpen(true);
  };

  return (
    <>
      <div>
        <div className="mb-6">
          <div className="font-medium text-body-md text-strong mb-4">
            {t('account:form.loginAndSecurity.emailAddress')}
          </div>

          <div>
            <EmailInput
              label={t('account:form.loginAndSecurity.email')}
              type={'email'}
              name={'accountEmail'}
              id={'accountEmail'}
            />
          </div>
        </div>

        <div className="mb-8 space-y-4">
          <div className="font-medium text-body-md text-strong">{t('account:form.loginAndSecurity.password')}</div>

          <div className="">
            <PasswordInput
              label={t('account:form.loginAndSecurity.currentPassword')}
              type={'password'}
              name={'currentPassword'}
              id={'currentPassword'}
            />
          </div>

          <div className="">
            <PasswordInput
              label={t('account:form.loginAndSecurity.newPassword')}
              type={'password'}
              name={'newPassword'}
              id={'newPassword'}
            />
          </div>

          <div>
            <PasswordInput
              label={t('account:form.loginAndSecurity.confirmPassword')}
              type={'password'}
              name={'confirmPassword'}
              id={'confirmPassword'}
            />
          </div>
        </div>

        <div className="mb-12 flex justify-end">
          <AltButton
            buttonType="primary"
            size="xs"
            className="w-[162px] "
            label={t('account:form.loginAndSecurity.changePassword')}
            isLoading={false}
          />
        </div>

        <div>
          <div className="font-semibold text-body-md text-[#000000] mb-2">
            {t('account:form.loginAndSecurity.deleteAccountHeader')}
          </div>
          <p className="text-default text-body-sm ">
            {t('account:form.loginAndSecurity.deleteAccountContent')}
            <span className="font-semibold"> {t('account:form.loginAndSecurity.finalWarning')}</span>
          </p>

          <div className="mt-8 flex justify-end">
            <button
              className="bg-[#EF4444] px-4 py-2.5 rounded-full h-[40px] text-body-sm hover:bg-primary text-white font-medium text-center"
              onClick={openAccountDeletionModal}
            >
              {t('account:form.loginAndSecurity.confirmAccountDeletion')}
            </button>
          </div>
        </div>
      </div>

      <ConfirmAccountDeletionModal
        closeModal={closeAccountDeletionModal}
        modalIsOpen={confirmAccountDeletionModalOpen}
      />
    </>
  );
};

export default LoginAndSecuritySettings;
