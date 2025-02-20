import React, { useState, useRef } from 'react';
import classNames from 'classnames';

interface IProps {
  onChange: (value: string[]) => void;
  isOtpValid?: boolean;
  isFormSubmitted?: boolean;
}

const NUM_OF_VALUES = 6;

export const OtpCode = ({ onChange, isOtpValid = true, isFormSubmitted = false }: IProps) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otp, setOtp] = useState<string[]>(Array(NUM_OF_VALUES).fill(''));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    const newOtp = [...otp];

    if (e.key === 'Backspace') {
      e.preventDefault();
      newOtp[index] = '';
      setOtp(newOtp);
      onChange(newOtp);
    } else if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      newOtp[index] = e.key;
      setOtp(newOtp);
      onChange(newOtp);

      if (index < NUM_OF_VALUES - 1) {
        const nextInput = inputRefs.current[index + 1];
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(0, 1);
        }
      }
    }
  };

  const handleInputChange = (e: any, index: number) => {
    const value = e.target.value;

    if (/^[0-9]$/.test(value) || value === '') {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      onChange(newOtp);

      if (value && index < NUM_OF_VALUES - 1) {
        const nextInput = inputRefs.current[index + 1];
        if (nextInput) {
          nextInput.focus();
        }
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>, startIndex: number) => {
    e.preventDefault(); // Prevent the default paste behavior
    const pasteData = e.clipboardData.getData('text').slice(0, NUM_OF_VALUES);

    if (/^\d+$/.test(pasteData)) {
      const newOtp = [...otp];

      for (let i = 0; i < pasteData.length && startIndex + i < NUM_OF_VALUES; i++) {
        newOtp[startIndex + i] = pasteData[i];
      }

      setOtp(newOtp);
      onChange(newOtp);

      const lastFilledIndex = newOtp.findIndex(value => value === '');
      const focusIndex = lastFilledIndex === -1 ? NUM_OF_VALUES - 1 : lastFilledIndex;
      inputRefs.current[focusIndex]?.focus();
    }
  };

  return (
    <div className="mt-4 flex justify-between">
      {Array(NUM_OF_VALUES)
        .fill('')
        .map((_, index) => (
          <input
            key={index}
            ref={el => {
              inputRefs.current[index] = el;
            }}
            type="tel"
            autoComplete="one-time-code"
            value={otp[index] || ''}
            onInput={e => handleInputChange(e, index)}
            onKeyDown={e => handleKeyDown(e, index)}
            onPaste={e => handlePaste(e, index)}
            maxLength={1}
            className={classNames(
              'rounded-sm h-[50px] text-center border-gray-300 outline-none focus:border-primary focus:ring-primary',
              {
                'border-nebula-200': isOtpValid || !isFormSubmitted,
                'border-red-300': !isOtpValid && isFormSubmitted
              }
            )}
            style={{ width: '42px', fontSize: '24px' }}
          />
        ))}
    </div>
  );
};
