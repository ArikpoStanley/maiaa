import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import React, { useRef, useState } from 'react';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { MinusIcon } from '@/app/[locale]/(shared)/icons/MinusIcon';
import { PlusIcon } from '@/app/[locale]/(shared)/icons/PlusIcon';

export const ExtrasCounter = () => {
  const [amount, setAmount] = useState<number>(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [wasInputFocused, setWasInputFocused] = useState(false);
  const isMobile = useIsMobile();

  useClickOutside(wrapperRef, () => setWasInputFocused(false));

  const decreaseamount = () => {
    if (amount > 0) {
      setAmount(prevState => prevState - 1);
    }
    if (wasInputFocused && isMobile) {
      inputRef.current?.focus();
    }
  };

  const increaseamount = () => {
    setAmount(prevState => prevState + 1);
    if (wasInputFocused && isMobile) {
      inputRef.current?.focus();
    }
  };

  const handleGuestsNumberInputChange = (value: string) => {
    if (!isNaN(Number(value)) && Number(value) <= 150) {
      setAmount(Number(value));
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={`bg-white rounded-full flex mt-4 items-center tablet:w-fit animate-fade-in 'tablet:border tablet:shadow-elevationMd'`}
    >
      <IconButton buttonType="tertiary" onClick={decreaseamount} icon={<MinusIcon />} />

      <input
        value={amount}
        ref={inputRef}
        onFocus={() => setWasInputFocused(true)}
        type="tel"
        className={` ${isMobile && 'w-full flex-1'} py-2 mx-2 border rounded-full w-[64px] border-nebula-100 text-body-md text-strong text-center focus:ring-nebula focus:border-nebula`}
        onChange={event => handleGuestsNumberInputChange(event.target.value)}
      />

      <IconButton buttonType="tertiary" onClick={increaseamount} icon={<PlusIcon />} />
    </div>
  );
};
