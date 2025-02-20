'use client';

import { AuthModal } from '@/app/[locale]/(auth)/components/AuthModal';
import React, { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/app/[locale]/(shared)/components/Input';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { z } from 'zod';
import { finishSignUp } from '@/app/[locale]/(auth)/actions';
import { PhoneInput } from '@/app/[locale]/(shared)/components/PhoneInput';
import { Country, DEFAULT_COUNTRY } from '@/app/[locale]/(shared)/constants/supported-countries';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { Checkbox } from '@/app/[locale]/(shared)/components/Checkbox';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { Link } from '@/app/[locale]/(shared)/components/Link';

export const FinishSigningUpModal = () => {
  const { t } = useTranslation();
  const [isSignUpFinished, setIsSignUpFinished] = useState(false);

  const { authModalOpen, authModalState, setAuthModalOpen } = useContext(AuthenticationContext);
  const [firstName, setFirstname] = useState(authModalState.firstName ?? '');
  const [lastName, setLastname] = useState(authModalState.lastName ?? '');
  const [company, setCompany] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phoneNumber, setPhoneNumber] = useState('');

  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');

  useEffect(() => {
    if (authModalState.firstName) {
      setFirstname(authModalState.firstName);
    }
  }, [authModalState.firstName]);

  useEffect(() => {
    if (authModalState.lastName) {
      setLastname(authModalState.lastName);
    }
  }, [authModalState.lastName]);


  useEffect(() => {
    if (!isFormSubmitted) {
      return;
    }

    const result = finishSignUpSchema.safeParse({ firstName, lastName, phoneNumber });

    if (result.success) {
      setFirstNameError('');
      setLastNameError('');
      setPhoneNumberError('');
      return;
    }

    setErrorMessages(result);
  }, [firstName, lastName, phoneNumber]);

  const closeModal = () => {
    setFirstname('');
    setLastname('');
    setCompany('');
    setPhoneNumber('');
    setFirstNameError('');
    setLastNameError('');
    setIsFormSubmitted(false);
    setAuthModalOpen(AuthModalType.NONE);
  };

  const finishSignUpSchema = z.object({
    firstName: z
      .string()
      .trim()
      .min(1, { message: t('authentication:errors.noFirstName') })
      .regex(/^[a-zA-Z]+$/, { message: t('authentication:errors.invalidName') }),
    lastName: z
      .string()
      .trim()
      .min(1, { message: t('authentication:errors.noLastName') })
      .regex(/^[a-zA-Z]+$/, { message: t('authentication:errors.invalidName') }),
    company: z.string().trim().optional(),
    phoneNumber: z
      .string()
      .trim()
      .optional()
      .refine(
        value => !value || (selectedCountry.min === selectedCountry.max ? value.length === selectedCountry.min : true),
        {
          message: t('authentication:errors.invalidPhoneNumber', { digits: selectedCountry.min })
        }
      )
      .refine(value => !value || value.length >= selectedCountry.min, {
        message: t('authentication:errors.invalidPhoneNumberMinDigits', { digits: selectedCountry.min })
      })
      .refine(value => !value || value.length <= selectedCountry.max, {
        message: t('authentication:errors.invalidPhoneNumberMaxDigits', { digits: selectedCountry.max })
      })
  });

  const setErrorMessages = (result: any) => {
    const firstNameErrors = result.error.issues.filter((issue: { path: string[] }) => issue.path[0] === 'firstName');
    setFirstNameError(firstNameErrors.length ? firstNameErrors[0].message : '');

    const lastNameErrors = result.error.issues.filter((issue: { path: string[] }) => issue.path[0] === 'lastName');
    setLastNameError(lastNameErrors.length ? lastNameErrors[0].message : '');

    const phoneNumberErrors = result.error.issues.filter(
      (issue: { path: string[] }) => issue.path[0] === 'phoneNumber'
    );
    setPhoneNumberError(phoneNumberErrors.length ? phoneNumberErrors[0].message : '');
  };

  const clientAction = async () => {
    setIsFormSubmitted(true);

    const result = finishSignUpSchema.safeParse({ firstName, lastName, company, phoneNumber });

    if (!result.success) {
      setErrorMessages(result);
      return;
    }

    const formData = new FormData();
    formData.append('email', authModalState.email || '');
    formData.append('firstName', firstName.trim());
    formData.append('lastName', lastName.trim());

    if (company) {
      formData.append('company', company.trim());
    }

    if (phoneNumber) {
      formData.append('phoneNumber', `${selectedCountry.value}${phoneNumber.trim()}`);
    }

    const response = await finishSignUp(formData);

    if (response.message) {
      alert(response.details[0]);
      return;
    }

    setIsSignUpFinished(true);
  };

  const signUpFinishedBody = (
    <div className="mt-6">
      <Button label={t('authentication:continue')} fluid onClick={closeModal} />
    </div>
  );

  const signUpNotFinishedBody = (
    <div>
      <form action={clientAction} noValidate>
        <div className={'mt-6'}>
          <Input
            label={t('authentication:firstName')}
            placeholder={t('authentication:firstName')}
            type={'text'}
            id={'firstName'}
            name={'firstName'}
            value={firstName}
            disabled={!!authModalState.firstName}
            errorMessage={firstNameError}
            onChange={e => setFirstname(e.target.value)}
          />
        </div>

        <div className={'mt-6'}>
          <Input
            label={t('authentication:lastName')}
            placeholder={t('authentication:lastName')}
            type={'text'}
            id={'lastName'}
            name={'lastName'}
            value={lastName}
            disabled={!!authModalState.lastName}
            errorMessage={lastNameError}
            onChange={e => setLastname(e.target.value)}
          />
        </div>

        <div className={'mt-6'}>
          <Input
            label={t('authentication:company')}
            placeholder={t('authentication:company')}
            type={'text'}
            name={'company'}
            id={'company'}
            value={company}
            onChange={e => setCompany(e.target.value)}
          />
        </div>

        <div className={'mt-6'}>
          <PhoneInput
            placeholder={t('authentication:phoneNumber')}
            selectedCountry={selectedCountry}
            name={'phoneNumber'}
            setSelectedCountry={setSelectedCountry}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            errorMessage={phoneNumberError}
          />
        </div>

        <div className="my-6">
          <Button type="submit" fluid label={t('authentication:agreeAndContinue')} />
        </div>

        <p className={'text-default mb-4 text-body-sm'}>
          {t('authentication:continueText')}{' '}
          <Link to="/terms-and-conditions" text={t('authentication:termsAndConditions')} /> {t('authentication:and')}{' '}
          <Link to="/privacy-policy" text={t('authentication:privacyPolicy')}></Link>.
        </p>

        <Separator type="horizontal" />

        <p className={'text-default mt-4 mb-6 text-body-sm'}>{t('authentication:marketingText')}</p>

        <Checkbox id="no-marketing" label={t('authentication:noMarketing')} />
      </form>
    </div>
  );

  return (
    <AuthModal
      showCloseButton={!isSignUpFinished}
      isOpen={authModalOpen === AuthModalType.FINISH_SIGNING_UP}
      onClose={closeModal}
      title={isSignUpFinished ? t('authentication:welcomeToMaiaa') : t('authentication:finishSigningUp')}
      subtitle={
        isSignUpFinished
          ? t('authentication:welcomeToMaiaaDescription')
          : t('authentication:finishSigningUpDescription')
      }
      body={isSignUpFinished ? signUpFinishedBody : signUpNotFinishedBody}
    />
  );
};
