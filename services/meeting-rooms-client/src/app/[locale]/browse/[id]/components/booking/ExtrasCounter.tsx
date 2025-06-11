import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import React, { useRef, useState } from 'react';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { MinusIcon } from '@/app/[locale]/(shared)/icons/MinusIcon';
import { PlusIcon } from '@/app/[locale]/(shared)/icons/PlusIcon';

interface ExtrasCounterProps {
  value: number;
  onChange: (newValue: number) => void;
}

export const ExtrasCounter = ({ value, onChange }: ExtrasCounterProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [wasInputFocused, setWasInputFocused] = useState(false);
  const isMobile = useIsMobile();

  useClickOutside(wrapperRef, () => setWasInputFocused(false));

  const decreaseamount = () => {
    const newValue = Math.max(0, value - 1);
    onChange(newValue);
    if (wasInputFocused && isMobile) {
      inputRef.current?.focus();
    }
  };

  const increaseamount = () => {
    onChange(value + 1);
    if (wasInputFocused && isMobile) {
      inputRef.current?.focus();
    }
  };

  const handleInputChange = (inputValue: string) => {
    const numValue = parseInt(inputValue, 10);
    if (inputValue === '') {
      onChange(0);
    } else if (!isNaN(numValue) && numValue >= 0) {
      onChange(numValue);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={`bg-white rounded-full flex mt-4 items-center tablet:w-fit animate-fade-in 'tablet:border tablet:shadow-elevationMd'`}
    >
      <IconButton buttonType="tertiary" onClick={decreaseamount} icon={<MinusIcon />} />

      <input
        value={String(value)}
        ref={inputRef}
        type="tel"
        className={` ${isMobile && 'w-full flex-1'} py-2 mx-2 border rounded-full w-[64px] border-nebula-100 text-body-md text-strong text-center focus:ring-nebula focus:border-nebula`}
        onChange={event => handleInputChange(event.target.value)}
      />

      <IconButton buttonType="tertiary" onClick={increaseamount} icon={<PlusIcon />} />
    </div>
  );
};
