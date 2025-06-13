'use client';

import React, { useState, useRef, InputHTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import ConfirmNewEmailModal from './ConfirmNewEmailModal';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  errorMessage?: string;
  label?: string;
}

export const EmailInput = ({ id, label, errorMessage, ...rest }: IProps) => {
  const [showConfirmEmail, setShowConfirmEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { t } = useTranslation();

  const handlePasswordToggle = (e: React.MouseEvent<HTMLParagraphElement>) => {
    e.preventDefault();
    if (inputRef.current) {
      inputRef.current.focus();
    }
    setShowConfirmEmail(true);
  };

  const closeConfirmEmailModal = () => {
    setShowConfirmEmail(false);
  };

  const openConfirmEmailModal = () => {
    setShowConfirmEmail(true);
  };

  return (
    <>
      <div className="relative z-0">
        <input
          {...rest}
          id={id}
          ref={inputRef}
          autoComplete="off"
          placeholder=" "
          className={classNames(
            'block p-0 pb-2 pt-7 h-[58px] w-full text-strong text-label-md leading-4 bg-transparent border-0 border-b border-nebula-200 appearance-none focus:outline-none focus:ring-0 focus:border-nebula peer',
            {
              'border-b-error focus:border-b-error': errorMessage
            }
          )}
        />
        <label
          htmlFor={id}
          className={classNames(
            'absolute text-label-md text-placeholder duration-300 transform -translate-y-6 scale-75 top-6 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-default peer-focus:font-medium rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto',
            {
              '!text-error': errorMessage
            }
          )}
        >
          {label}
        </label>

        <p
          aria-hidden="true"
          className="absolute bottom-0 top-4 right-0 flex items-center cursor-pointer font-semibold text-label-sm text-strong"
          onMouseDown={handlePasswordToggle}
        >
          Edit
        </p>
      </div>
      {errorMessage && <ErrorMessage msg={errorMessage} />}

      <ConfirmNewEmailModal closeModal={closeConfirmEmailModal} modalIsOpen={showConfirmEmail} />
    </>
  );
};
