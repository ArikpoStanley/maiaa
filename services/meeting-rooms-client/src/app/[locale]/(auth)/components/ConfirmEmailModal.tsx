'use client';

import { useTranslation } from 'react-i18next';
import { AuthModal } from '@/app/[locale]/(auth)/components/AuthModal';
import { useContext, useEffect, useState } from 'react';
import { resendVerificationCode, verifyEmail } from '@/app/[locale]/(auth)/actions';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { OtpCode } from '@/app/[locale]/(auth)/components/OtpCode';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import { useRouter } from 'next/navigation';

const MAX_NUM_OF_ATTEMPTS = 3;
const SECONDS_BEFORE_RETRY = 30;
const CONTACT_EMAIl = 'hello@maiaa.com';
const INVALID_CODE_ERROR = 'Invalid verification code provided, please try again.';
const EXPIRED_CODE_ERROR = 'Code expired';
const INITIAL_CODE = Array(6).fill('');

export const ConfirmEmailModal = () => {
  const { t } = useTranslation();
  const [otp, setOtp] = useState<string[]>(INITIAL_CODE);
  const [seconds, setSeconds] = useState(0);
  const [isOtpValid, setIsOtpValid] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [expiredCodeError, setExpiredCoreError] = useState(false);
  const [numOfAttempts, setNumOfAttempts] = useState(0);
  const { authModalState, authModalOpen, setAuthModalOpen, setAuthModalState } = useContext(AuthenticationContext);
  const { backButtonRoute, setBackButtonRoute } = useContext(AuthenticationContext);
  const router = useRouter();

  useEffect(() => {
    if (seconds > 0) {
      const intervalId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);

      return () => clearInterval(intervalId);
    }
  }, [seconds]);

  const sendEmail = async () => {
    setNumOfAttempts(prevState => prevState + 1);
    setOtp(INITIAL_CODE);
    setErrorMessage('');
    setIsFormSubmitted(false);

    const formData = new FormData();
    formData.append('email', authModalState.email || '');
    await resendVerificationCode(formData);
    setSeconds(SECONDS_BEFORE_RETRY);
  };

  const closeModal = () => {
    setOtp(INITIAL_CODE);
    setErrorMessage('');
    setIsFormSubmitted(false);
    setAuthModalOpen(AuthModalType.NONE);
    router.push('/');
  };

  const submitForm = async (code: string[]) => {
    const formData = new FormData();
    formData.append('email', authModalState.email ?? '');
    formData.append('code', code.join(''));

    const response = await verifyEmail(formData);

    if (!response.message) {
      setAuthModalState({ email: authModalState.email });
      setAuthModalOpen(AuthModalType.FINISH_SIGNING_UP);
      return;
    }

    if (response.details[0] === INVALID_CODE_ERROR) {
      setErrorMessage(t('authentication:errors.invalidCode'));
      setIsOtpValid(false);
      return;
    }

    if (response.details[0] === EXPIRED_CODE_ERROR) {
      setExpiredCoreError(true);
      return;
    }

    alert(response.details[0]);
  };

  const confirmEmail = async () => {
    setIsFormSubmitted(true);
    setErrorMessage('');

    if (!isOtpValid) {
      setErrorMessage(t('authentication:errors.noVerificationCode'));
      return;
    }

    await submitForm(otp);
  };

  const handleOtpCodeChange = async (otp: string[]) => {
    setOtp(otp);
    const isOtpValid = otp.join('').length === 6;
    setIsOtpValid(isOtpValid);

    if (isOtpValid) {
      setErrorMessage('');
      setIsFormSubmitted(true);
      await submitForm(otp);
    } else {
      setErrorMessage(isFormSubmitted ? t('authentication:errors.noVerificationCode') : '');
    }
  };

  const secondsMessage =
    seconds > 1 ? t('authentication:waitXSeconds', { seconds }) : t('authentication:waitOneSecond');

  const confirmEmailBody = (
    <div>
      <OtpCode onChange={handleOtpCodeChange} isOtpValid={isOtpValid} isFormSubmitted={isFormSubmitted} />
      {errorMessage && <ErrorMessage msg={errorMessage} />}
      {expiredCodeError && (
        <p className="mt-1.5 text-[14px] text-red">
          {`${t('authentication:errors.codeExpired')} "${t('authentication:sendAgain')}".`}
        </p>
      )}

      <p className={'text-default text-label-sm mt-4'}>
        {t('authentication:enterTheCode')} <span className="font-semibold">{authModalState.email}</span>
      </p>

      <div className="mt-6">
        <Button fluid type="submit" label={t('authentication:confirmAndContinue')} onClick={confirmEmail} />
      </div>

      <p className={'text-default text-center text-label-sm font-medium mt-6'}>
        {numOfAttempts < MAX_NUM_OF_ATTEMPTS && seconds === 0 && !expiredCodeError && (
          <>
            {t('authentication:didntReceiveEmail')}{' '}
            <span className="font-semibold text-strong cursor-pointer" onClick={sendEmail}>
              {' '}
              {t('authentication:sendAgain')}{' '}
            </span>
          </>
        )}
        {numOfAttempts < MAX_NUM_OF_ATTEMPTS && seconds > 0 && !expiredCodeError && (
          <span className="font-medium">{secondsMessage}</span>
        )}

        {numOfAttempts === MAX_NUM_OF_ATTEMPTS && !expiredCodeError && (
          <>
            {t('authentication:errors.maxNumOfAttempts')}{' '}
            <span className={'underline cursor-pointer'}>{CONTACT_EMAIl}</span>
            {t('authentication:errors.forAdditionalHelp')}
          </>
        )}

        {expiredCodeError && (
          <span className="font-semibold text-strong cursor-pointer" onClick={sendEmail}>
            {' '}
            {t('authentication:sendAgain')}{' '}
          </span>
        )}
      </p>
    </div>
  );

  return (
    <AuthModal
      title={t('authentication:confirmYourEmail')}
      subtitle={t('authentication:confirmYourEmailDescription')}
      isOpen={authModalOpen === AuthModalType.CONFIRM_EMAIL}
      showCloseButton
      showBackButton={backButtonRoute !== AuthModalType.NONE}
      onClose={closeModal}
      onGoBack={() => {
        if (backButtonRoute !== AuthModalType.NONE) {
          setAuthModalOpen(backButtonRoute);
          setBackButtonRoute(AuthModalType.NONE);
        }
      }}
      body={confirmEmailBody}
    />
  );
};
