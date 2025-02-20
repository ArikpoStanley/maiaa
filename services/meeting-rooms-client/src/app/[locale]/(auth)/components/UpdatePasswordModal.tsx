'use client';

import { useTranslation } from 'react-i18next';
import { AuthModal } from '@/app/[locale]/(auth)/components/AuthModal';
import React, { useContext, useEffect, useState } from 'react';
import { PasswordValidator } from '@/app/[locale]/(auth)/components/PasswordValidator';
import { PasswordInput } from '@/app/[locale]/(shared)/components/PasswordInput';
import { z } from 'zod';
import { resetPassword } from '@/app/[locale]/(auth)/actions';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';

export const UpdatePasswordModal = () => {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordUpdated, setIsPasswordUpdated] = useState(false);

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const [failedToUpdatePassword, setFailedToUpdatePassword] = useState(false);
  const { authModalOpen, backButtonRoute, authModalState, setAuthModalState, setAuthModalOpen } =
    useContext(AuthenticationContext);

  useEffect(() => {
    if (password.length > 0 && formSubmitted) {
      const result = updatePasswordSchema.safeParse({ password, confirmPassword });

      const passwordErrors = result.error?.issues.filter(issue => issue.path[0] === 'password');
      setPasswordError(passwordErrors?.length ? passwordErrors[0].message : '');
    }
  }, [password]);

  useEffect(() => {
    if (confirmPassword.length > 0 && formSubmitted) {
      const result = updatePasswordSchema.safeParse({ password, confirmPassword });

      const confirmPasswordErrors = result.error?.issues.filter(issue => issue.path[0] === 'confirmPassword');
      setConfirmPasswordError(confirmPasswordErrors?.length ? confirmPasswordErrors[0].message : '');
    }
  }, [password, confirmPassword]);

  const closeModal = () => {
    setPassword('');
    setConfirmPassword('');
    setPasswordError('');
    setConfirmPasswordError('');
    setFormSubmitted(false);
    setAuthModalOpen(AuthModalType.NONE);
  };

  const clientAction = async (formData: FormData) => {
    setFormSubmitted(true);

    const result = updatePasswordSchema.safeParse({ password, confirmPassword });

    if (!result.success) {
      const passwordErrors = result.error.issues.filter(issue => issue.path[0] === 'password');
      const confirmPasswordErrors = result.error.issues.filter(issue => issue.path[0] === 'confirmPassword');

      if (passwordErrors.length) {
        setPasswordError(passwordErrors[0].message);
      } else {
        setPasswordError('');
      }

      if (confirmPasswordErrors.length) {
        setConfirmPasswordError(confirmPasswordErrors[0].message);
      } else {
        setConfirmPasswordError('');
      }
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append('email', authModalState.email?.trim() || '');
    formDataToSend.append('password', formData.get('password') as string);
    formDataToSend.append('code', authModalState.code || '');

    const response = await resetPassword(formDataToSend);

    if (!response.message) {
      setIsPasswordUpdated(true);
      return;
    }

    if (response.details[0] === 'reset password failed') {
      setFailedToUpdatePassword(true);
      return;
    }

    alert(response.details[0]);
  };

  const updatePasswordSchema = z.object({
    password: z
      .string()
      .min(1, { message: t('authentication:errors.noPassword') })
      .trim()
      .min(8, { message: t('authentication:errors.invalidPassword') })
      .max(50, { message: t('authentication:errors.invalidPassword') })
      .regex(/[A-Z]/, { message: t('authentication:errors.invalidPassword') })
      .regex(/[^a-zA-Z\s]/, { message: t('authentication:errors.invalidPassword') }),
    confirmPassword: z
      .string()
      .min(1, { message: t('authentication:errors.noConfirmPassword') })
      .refine(data => data === password, { message: t('authentication:errors.passwordsDontMatch') })
  });

  const getPasswordUpdatedBody = (
    <div className="mt-6">
      <Button fluid onClick={() => setAuthModalOpen(AuthModalType.SIGN_IN)} label={t('authentication:login')} />
    </div>
  );

  const getBody = () => {
    return (
      <div>
        <form action={clientAction} noValidate>
          <div className="mt-6">
            <PasswordInput
              id="password"
              value={password}
              name={'password'}
              placeholder={t('authentication:password')}
              errorMessage={passwordError}
              onChange={e => setPassword(e.target.value)}
              label={t('authentication:password')}
            />
          </div>

          {password.length > 0 && (
            <div className="mt-2">
              <PasswordValidator password={password} validate={true} />
            </div>
          )}

          <div className="mt-6">
            <PasswordInput
              id="confirmPassword"
              name={'confirmPassword'}
              placeholder={t('authentication:reEnterPassword')}
              value={confirmPassword}
              errorMessage={confirmPasswordError}
              onChange={e => setConfirmPassword(e.target.value)}
              label={t('authentication:reEnterPassword')}
            />
          </div>

          <div className="mt-6">
            <Button fluid type="submit" label={t('authentication:update')} />
          </div>
        </form>

        {failedToUpdatePassword && (
          <p className="mt-2 text-label-sm text-error">
            {t('authentication:errors.failedToUpdatePassword')} {t('authentication:errors.click')}{' '}
            <span
              onClick={() => {
                setAuthModalState({ email: authModalState.email });
                setAuthModalOpen(AuthModalType.FORGOT_PASSWORD);
              }}
              className={'underline font-bold cursor-pointer'}
            >
              {t('authentication:errors.here')}
            </span>{' '}
            {t('authentication:errors.toRequestNew')}
          </p>
        )}
      </div>
    );
  };

  return (
    <AuthModal
      isOpen={authModalOpen === AuthModalType.UPDATE_PASSWORD}
      onClose={closeModal}
      showCloseButton={backButtonRoute !== AuthModalType.NONE}
      title={isPasswordUpdated ? t('authentication:passwordUpdated') : t('authentication:updatePassword')}
      body={isPasswordUpdated ? getPasswordUpdatedBody : getBody()}
    />
  );
};
