import React, { ChangeEvent, InputHTMLAttributes, useRef } from 'react';
import classNames from 'classnames';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';
import { MinusIcon } from '@/app/[locale]/(shared)/icons/MinusIcon';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { PlusIcon } from '@/app/[locale]/(shared)/icons/PlusIcon';
import { HintMessage } from '@/app/[locale]/(shared)/components/HintMessage';

interface IProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  errorMessage?: string;
  label?: string;
  value: number;
  onChange: (newValue: number) => void;
  hintMessage?: string;
}

export const NumberOfGuestsInput = ({ id, label, errorMessage, onChange, hintMessage, value, ...rest }: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const currentMin = 0;

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const sanitizedStringValue = event.target.value.replace(/[^\x20-\x7E]/g, '');

    if (sanitizedStringValue === '') {
      onChange(currentMin);
      return;
    }

    const numericValue = parseInt(sanitizedStringValue, 10);

    if (!isNaN(numericValue)) {
      onChange(Math.max(currentMin, numericValue));
    }
  };

  const handleDecrement = () => {
    onChange(Math.max(currentMin, value - 1));
  };

  const handleIncrement = () => {
    onChange(value + 1);
  };

  const isDisabled = rest.disabled;
  const isDecrementDisabled = isDisabled || value <= currentMin;

  return (
    <div className="relative">
      <div className="relative z-0">
        <input
          {...rest}
          id={id}
          ref={inputRef}
          value={String(value)}
          onChange={handleInputChange}
          autoComplete="off"
          placeholder=" "
          className={classNames(
            'block p-0 pr-10 pt-7 pb-2 h-[58px] w-full text-strong text-label-md leading-4 bg-transparent border-0 border-b border-nebula-200 appearance-none focus:outline-none focus:ring-0 focus:border-nebula peer',
            {
              'border-b-error focus:border-b-error': errorMessage
            }
          )}
        />
        <div className="absolute inset-y-0 right-0 flex items-center gap-2">
          <IconButton
            buttonType="tertiary"
            size="tiny"
            icon={<MinusIcon />}
            onClick={handleDecrement}
            disabled={isDecrementDisabled}
            aria-label="Decrease guests"
          />
          <IconButton
            buttonType="tertiary"
            size="tiny"
            icon={<PlusIcon />}
            onClick={handleIncrement}
            disabled={isDisabled}
            aria-label="Increase guests"
          />
        </div>
        <label
          htmlFor={id}
          className={classNames(
            'absolute text-label-md text-placeholder duration-300 transform -translate-y-6 scale-75 top-6 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-default peer-focus:font-medium rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto',
            '',
            {
              '!text-error': errorMessage
            }
          )}
        >
          {label}
        </label>
      </div>
      {errorMessage && <ErrorMessage msg={errorMessage} />}

      {hintMessage && (
        <div className="!text-body-xs">
          <p className="mt-2 text-default">{hintMessage}</p>
        </div>
      )}
    </div>
  );
};
