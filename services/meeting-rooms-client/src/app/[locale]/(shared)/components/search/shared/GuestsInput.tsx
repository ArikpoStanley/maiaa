import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import React, { useContext, useRef, useState } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { usePathname } from 'next/navigation';
import { MinusIcon } from '@/app/[locale]/(shared)/icons/MinusIcon';
import { PlusIcon } from '@/app/[locale]/(shared)/icons/PlusIcon';

export const GuestsInput = () => {
  const { numberOfGuests, setNumberOfGuests } = useContext(SearchContext);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [wasInputFocused, setWasInputFocused] = useState(false);
  const isMobile = useIsMobile();

  useClickOutside(wrapperRef, () => setWasInputFocused(false));

  const decreaseNumberOfGuests = () => {
    if (numberOfGuests > 0) {
      setNumberOfGuests(prevState => prevState - 1);
    }
    if (wasInputFocused && isMobile) {
      inputRef.current?.focus();
    }
  };

  const increaseNumberOfGuests = () => {
    setNumberOfGuests(prevState => prevState + 1);
    if (wasInputFocused && isMobile) {
      inputRef.current?.focus();
    }
  };

  const handleGuestsNumberInputChange = (value: string) => {
    if (!isNaN(Number(value)) && Number(value) <= 150) {
      setNumberOfGuests(Number(value));
    }
  };

  const isBrowsePage = usePathname().includes('browse');

  return (
    <div
      ref={wrapperRef}
      className={`bg-white rounded-full flex p-2 items-center w-fit animate-fade-in ${isBrowsePage ? 'tablet:border tablet:shadow-elevationMd' : ''}`}
    >
      <IconButton buttonType="tertiary" onClick={decreaseNumberOfGuests} icon={<MinusIcon />} />

      <input
        value={numberOfGuests}
        ref={inputRef}
        onFocus={() => setWasInputFocused(true)}
        type="tel"
        className="py-2 mx-2 border rounded-full w-[64px] border-nebula-100 text-body-md text-strong text-center focus:ring-nebula focus:border-nebula"
        onChange={event => handleGuestsNumberInputChange(event.target.value)}
      />

      <IconButton buttonType="tertiary" onClick={increaseNumberOfGuests} icon={<PlusIcon />}/>
    </div>
  );
};
