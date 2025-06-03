import React, { ChangeEvent, InputHTMLAttributes, useRef } from 'react';
import classNames from 'classnames';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import { HintMessage } from './HintMessage';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  errorMessage?: string;
  label?: string;
  hintMessage?: string
}

export const Input = ({ id, label, errorMessage, hintMessage, onChange, ...rest }: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const filterInput = (event: ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = event.target.value.replace(/[^\x20-\x7E]/g, '');

    if (inputRef.current) {
      inputRef.current.value = sanitizedValue;
    }

    if (onChange) {
      const customEvent = { ...event, target: { ...event.target, value: sanitizedValue } };
      onChange(customEvent as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <>
      <div className="relative z-0">
        <input
          {...rest}
          id={id}
          ref={inputRef}
          onChange={filterInput}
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
      </div>
      {errorMessage && <ErrorMessage msg={errorMessage} />}
      {hintMessage && <HintMessage msg={hintMessage} />}
    </>
  );
};
