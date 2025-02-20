'use client';

import { AuthModal } from '@/app/[locale]/(auth)/components/AuthModal';
import { useTranslation } from 'react-i18next';
import { useContext, useEffect, useState } from 'react';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { PasswordInput } from '@/app/[locale]/(shared)/components/PasswordInput';
import { z } from 'zod';
import { signIn, signInWithExternalIdp } from '@/app/[locale]/(auth)/actions';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { SocialProviderButtons } from '@/app/[locale]/(auth)/components/SocialProviderButtons';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import { SocialProvidersEnum } from '@/app/[locale]/(auth)/enums/social-providers.enum';

export const SignInModal = () => {
  const { t } = useTranslation();
  const { authModalOpen, setAuthModalOpen, setAuthModalState, login, setBackButtonRoute } =
    useContext(AuthenticationContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loginError, setLoginError] = useState('');

  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  useEffect(() => {
    if (!isFormSubmitted) {
      return;
    }

    const result = signInSchema.safeParse({ email, password });

    if (result.success) {
      setEmailError('');
      setPasswordError('');
      setLoginError('');
      return;
    }

    setErrorMessages(result);
    setLoginError('');
  }, [email, password]);

  const setErrorMessages = (result: any) => {
    const emailErrors = result.error.issues.filter((issue: { path: string[] }) => issue.path[0] === 'email');
    setEmailError(emailErrors.length ? emailErrors[0].message : '');

    const passwordErrors = result.error.issues.filter((issue: { path: string[] }) => issue.path[0] === 'password');
    setPasswordError(passwordErrors.length ? passwordErrors[0].message : '');
  };

  const signInSchema = z.object({
    email: z
      .string()
      .trim()
      .min(1, { message: t('authentication:errors.noEmail') })
      .email({ message: t('authentication:errors.invalidEmail') }),
    password: z
      .string()
      .trim()
      .min(1, { message: t('authentication:errors.noPassword') })
  });

  const clientAction = async () => {
    setIsFormSubmitted(true);
    setLoginError('');

    const result = signInSchema.safeParse({ email, password });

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

    const response = await signIn(formData);

    if (response.accessToken) {
      login(response.accessToken, response.idToken);
      setAuthModalOpen(AuthModalType.NONE);
    } else if (response.nextStep && response.email) {
      switch (response.nextStep) {
        case 'finishSignUp': {
          setAuthModalState({ email: response.email });
          setAuthModalOpen(AuthModalType.FINISH_SIGNING_UP);
          return;
        }
        case 'confirmEmail': {
          setAuthModalState({ email: response.email });
          setAuthModalOpen(AuthModalType.CONFIRM_EMAIL);
          return;
        }
      }
    } else {
      handleError(response.details[0]);
    }
  };

  const handleError = (message: string) => {
    switch (message) {
      case 'PreAuthentication failed with error Cannot authenticate UNCONFIRMED user.':
      case 'User is not confirmed.': {
        setBackButtonRoute(AuthModalType.SIGN_IN);
        setAuthModalState({ email });
        setAuthModalOpen(AuthModalType.CONFIRM_EMAIL);
        return;
      }
      case 'PreAuthentication failed with error Cannot authenticate user before it finises signup.': {
        setBackButtonRoute(AuthModalType.SIGN_IN);
        setAuthModalState({ email });
        setAuthModalOpen(AuthModalType.FINISH_SIGNING_UP);
        return;
      }
      case 'PreAuthentication failed with error User not found.':
      case 'Incorrect username or password.': {
        setLoginError(t('authentication:errors.emailPasswordInvalidCombination'));
        return;
      }
      default: {
        alert(message);
      }
    }
  };

  const openSignUp = () => {
    setEmail('');
    setPassword('');
    setAuthModalOpen(AuthModalType.SIGN_UP);
  };

  const closeModal = () => {
    setEmail('');
    setPassword('');
    setEmailError('');
    setPasswordError('');
    setIsFormSubmitted(false);
    setAuthModalOpen(AuthModalType.NONE);
  };

  const openForgotPassword = () => {
    setAuthModalOpen(AuthModalType.FORGOT_PASSWORD);
  };

  const signInWithSocialProvider = async (provider: SocialProvidersEnum) => {
    const formData = new FormData();
    formData.append('idp', provider);

    const response = await signInWithExternalIdp(formData);

    const redirectUri = response?.redirectUrl;

    if (redirectUri) {
      window.location.href = redirectUri;
    }
  };

  const body = (
    <>
      <form action={clientAction} noValidate>
        <Input
          label={t('authentication:email')}
          placeholder={t('authentication:email')}
          type={'email'}
          errorMessage={emailError}
          id={'email'}
          name={'email'}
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

        {loginError && <ErrorMessage msg={loginError} />}

        <p
          className="cursor-pointer mt-4 mb-6 text-right text-strong text-label-sm font-medium ml-auto w-fit"
          onClick={openForgotPassword}
        >
          {t('authentication:forgotPassword')}
        </p>

        <div className="mt-6">
          <Button fluid label={t('authentication:continue')} type="submit" />
        </div>
      </form>

      <div className="my-6 flex items-center gap-2 text-default text-body-sm">
        <Separator type="horizontal" />
        <p className={'flex-shrink-0'}>{t('authentication:orContinueWith')}</p>
        <Separator type="horizontal" />
      </div>

      <SocialProviderButtons onClick={signInWithSocialProvider} />

      <p className={'text-center mt-6 text-default text-label-sm font-medium'}>
        {t('authentication:dontHaveAnAccount')}{' '}
        <span onClick={openSignUp} className="text-strong font-semibold cursor-pointer">
          {t('authentication:signUp')}
        </span>
      </p>
    </>
  );

  return (
    <AuthModal
      title={t('authentication:welcomeBack')}
      subtitle={t('authentication:signUpDescriptionText')}
      isOpen={authModalOpen === AuthModalType.SIGN_IN}
      showCloseButton
      onClose={closeModal}
      body={body}
    />
  );
};
