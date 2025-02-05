import React, { ChangeEvent, InputHTMLAttributes, useRef } from 'react';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  customClasses?: string;
  customLabelClasses?: string;
  prefix?: string;
}

export const RegularInput = ({ id, label, prefix, customClasses, customLabelClasses, onChange, ...rest }: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();

  const handleInputFocus = () => {
    if (!isMobile || !inputRef.current) {
      return;
    }

    const inputRect = inputRef.current.getBoundingClientRect();
    const modalFooterHeight = 82;
    const viewportHeight = window.innerHeight;

    const modalFooterCoveringInput = inputRect.bottom - (viewportHeight - modalFooterHeight) > 0;

    if (modalFooterCoveringInput) {
      inputRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  };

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
    <div className={customClasses}>
      {label && (
        <label htmlFor={id} className={'block text-label-md text-strong font-medium mb-2 ' + customLabelClasses}>
          {label}
        </label>
      )}
      <div className="relative">
        <span className="absolute inset-y-0 left-4 flex items-center text-strong text-body-md pointer-events-none">
          {prefix}
        </span>
        <input
          {...rest}
          ref={inputRef}
          id={id}
          onFocus={handleInputFocus}
          onChange={filterInput}
          className={`block w-full h-12 shadow-search rounded-sm text-strong border focus:border-nebula focus:ring-nebula border-slate-200 focus:ring-0 px-4 py-3 placeholder:text-placeholder placeholder:font-regular focus:placeholder:text-disabled tablet:placeholder-font-light text-body-md ${prefix ? 'pl-12' : ''}`}
        />
      </div>
    </div>
  );
};
