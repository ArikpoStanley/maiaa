'use client';

import { AuthModal } from '@/app/[locale]/(auth)/components/AuthModal';
import { useTranslation } from 'react-i18next';
import React, { useContext, useEffect, useState } from 'react';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import { z } from 'zod';
import { forgotPassword } from '@/app/[locale]/(auth)/actions';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';

export const ForgotPasswordModal = () => {
  const { t } = useTranslation();
  const { authModalState, authModalOpen, setAuthModalOpen } = useContext(AuthenticationContext);

  const [email, setEmail] = useState(authModalState.email || '');
  const [isPasswordReset, setIsPasswordReset] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    if (email.length > 0) {
      const result = forgotPasswordSchema.safeParse({ email });

      if (!result.success && formSubmitted) {
        const emailErrors = result.error.issues.filter(issue => issue.path[0] === 'email');
        if (emailErrors.length) {
          setEmailError(emailErrors[0].message);
        }
      } else {
        setEmailError('');
      }
    }
  }, [email]);

  const closeModal = () => {
    setIsPasswordReset(false);
    setEmail('');
    setAuthModalOpen(AuthModalType.NONE);
  };

  const forgotPasswordSchema = z.object({
    email: z
      .string()
      .trim()
      .min(1, { message: t('authentication:errors.noEmail') })
      .email({ message: t('authentication:errors.invalidEmail') })
  });

  const clientAction = async () => {
    setFormSubmitted(true);

    const result = forgotPasswordSchema.safeParse({ email });

    if (!result.success) {
      const emailErrors = result.error.issues.filter(issue => issue.path[0] === 'email');
      setEmailError(emailErrors.length ? emailErrors[0].message : '');

      return;
    }

    const formData = new FormData();
    formData.append('email', email.trim());

    await forgotPassword(formData);

    setIsPasswordReset(true);
  };

  const body = (
    <div>
      <form action={clientAction} noValidate>
        <div className="mt-6">
          <Input
            type="email"
            errorMessage={emailError}
            id="email"
            name={'email'}
            placeholder={t('authentication:email')}
            value={email}
            onChange={e => setEmail(e.target.value)}
            label={t('authentication:email')}
          />
        </div>

        <div className="mt-6">
          <Button fluid type="submit" label={t('authentication:continue')} />
        </div>
      </form>
    </div>
  );

  const successBody = (
    <div className="mt-6">
      <Button fluid label={t('authentication:continue')} onClick={closeModal} />
    </div>
  );

  return (
    <AuthModal
      isOpen={authModalOpen === AuthModalType.FORGOT_PASSWORD}
      onClose={closeModal}
      onGoBack={() => setAuthModalOpen(AuthModalType.SIGN_IN)}
      title={isPasswordReset ? t('authentication:wereOnIt') : t('authentication:forgotPassword')}
      showCloseButton
      showBackButton={!isPasswordReset}
      subtitle={
        isPasswordReset ? t('authentication:forgotPasswordSuccess') : t('authentication:forgotPasswordDescription')
      }
      body={isPasswordReset ? successBody : body}
    />
  );
};
