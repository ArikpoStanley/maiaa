'use client';

import { AuthModal } from '@/app/[locale]/(auth)/components/AuthModal';
import { useTranslation } from 'react-i18next';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import { useContext, useEffect, useState } from 'react';
import { PasswordValidator } from '@/app/[locale]/(auth)/components/PasswordValidator';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { PasswordInput } from '@/app/[locale]/(shared)/components/PasswordInput';
import { z } from 'zod';
import { signInWithExternalIdp, signUp } from '@/app/[locale]/(auth)/actions';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { SocialProviderButtons } from '@/app/[locale]/(auth)/components/SocialProviderButtons';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import { SocialProvidersEnum } from '@/app/[locale]/(auth)/enums/social-providers.enum';

export const SignUpModal = () => {
  const { t } = useTranslation();
  const { authModalOpen, setAuthModalOpen, setBackButtonRoute, setAuthModalState } = useContext(AuthenticationContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (email.length > 0) {
      const result = signupSchema.safeParse({ email, password });
      if (formSubmitted) {
        const emailErrors = result.error?.issues.filter(issue => issue.path[0] === 'email');
        setEmailError(emailErrors?.length ? emailErrors[0].message : '');
      }
    }
  }, [email]);

  useEffect(() => {
    if (password.length > 0) {
      const result = signupSchema.safeParse({ email, password });

      if (formSubmitted) {
        const passwordErrors = result.error?.issues.filter(issue => issue.path[0] === 'password');
        setPasswordError(passwordErrors?.length ? passwordErrors[0].message : '');
      }
    }
  }, [password]);

  const signupSchema = z.object({
    email: z
      .string()
      .trim()
      .min(1, { message: t('authentication:errors.noEmail') })
      .email({ message: t('authentication:errors.invalidEmail') }),
    password: z
      .string()
      .min(1, { message: t('authentication:errors.noPassword') })
      .trim()
      .min(8, { message: t('authentication:errors.invalidPassword') })
      .max(50, { message: t('authentication:errors.invalidPassword') })
      .regex(/[A-Z]/, { message: t('authentication:errors.invalidPassword') })
      .regex(/[^a-zA-Z\s]/, { message: t('authentication:errors.invalidPassword') })
  });

  const clientAction = async () => {
    setFormSubmitted(true);

    const result = signupSchema.safeParse({ email, password });

    if (!result.success) {
      const emailErrors = result.error.issues.filter(issue => issue.path[0] === 'email');
      setEmailError(emailErrors.length ? emailErrors[0].message : '');

      const passwordErrors = result.error.issues.filter(issue => issue.path[0] === 'password');
      setPasswordError(passwordErrors.length ? passwordErrors[0].message : '');

      return;
    }

    const formData = new FormData();
    formData.append('email', email.trim());
    formData.append('password', password.trim());

    const response = await signUp(formData);

    if (response.nextStep && response.email) {
      switch (response.nextStep) {
        case 'finishSignUp': {
          setBackButtonRoute(AuthModalType.SIGN_UP);
          setAuthModalState({ email: response.email });
          setAuthModalOpen(AuthModalType.FINISH_SIGNING_UP);
          return;
        }
        case 'confirmEmail': {
          setBackButtonRoute(AuthModalType.SIGN_UP);
          setAuthModalState({ email: response.email });
          setAuthModalOpen(AuthModalType.CONFIRM_EMAIL);
          return;
        }
        case 'loggedIn': {
          setBackButtonRoute(AuthModalType.SIGN_UP);
          setAuthModalOpen(AuthModalType.SIGN_IN);
          return;
        }
        default:
          return;
      }
    }

    if (!response.details.length) {
      return;
    }

    if (response?.details[0] === 'User already exists') {
      setEmailError(t('authentication:errors.alreadyExists'));
      return;
    }

    if (response?.details[0] === 'Incorrect username or password.') {
      setErrorMessage(t('authentication:errors.emailPasswordInvalidCombination'));
      return;
    }

    alert(response?.details[0]);
  };

  const openLogin = () => {
    setAuthModalOpen(AuthModalType.SIGN_IN);
  };

  const closeModal = () => {
    setEmail('');
    setPassword('');
    setEmailError('');
    setPasswordError('');
    setErrorMessage('');
    setFormSubmitted(false);
    setAuthModalOpen(AuthModalType.NONE);
  };

  const signUpWithSocialProvider = async (provider: SocialProvidersEnum) => {
    const formData = new FormData();
    formData.append('idp', provider);
    const response = await signInWithExternalIdp(formData);
    const redirectUri = response?.redirectUrl;

    if (redirectUri) {
      window.location.href = redirectUri;
    }
  };

  const signUpBody = (
    <div>
      <form action={clientAction} noValidate>
        <Input
          label={t('authentication:email')}
          placeholder={t('authentication:email')}
          type={'email'}
          name={'email'}
          id={'email'}
          errorMessage={emailError}
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <div className="mt-4">
          <PasswordInput
            label={t('authentication:password')}
            id={'password'}
            name={'password'}
            value={password}
            placeholder={t('authentication:password')}
            errorMessage={passwordError}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        {password.length > 0 && (
          <div className="mt-2">
            <PasswordValidator password={password} validate={true} />
          </div>
        )}

        {errorMessage && <ErrorMessage msg={errorMessage} />}

        <div className="mt-6">
          <Button fluid label={t('authentication:continue')} type="submit" />
        </div>
      </form>

      <div className="my-6 flex items-center gap-2 text-body-sm text-default">
        <Separator type="horizontal"/>
        <p className={'flex-shrink-0'}>{t('authentication:orContinueWith')}</p>
        <Separator type="horizontal" />
      </div>

      <SocialProviderButtons onClick={signUpWithSocialProvider} />

      <p className={'text-center mt-6 text-default text-label-sm font-medium'}>
        {t('authentication:alreadyHaveAnAccount')}{' '}
        <span onClick={openLogin} className="font-semibold text-strong cursor-pointer">
          {t('authentication:login')}
        </span>
      </p>
    </div>
  );

  return (
    <AuthModal
      title={t('authentication:joinMaiaa')}
      subtitle={t('authentication:signUpDescriptionText')}
      isOpen={authModalOpen === AuthModalType.SIGN_UP}
      showCloseButton
      onClose={closeModal}
      body={signUpBody}
    />
  );
};
