import React, { ChangeEvent, InputHTMLAttributes, useRef } from 'react';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const OutlinedInput = ({ id, label, onChange, ...rest }: IProps) => {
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
    <div className="relative rounded-sm bg-white px-4 py-3 border border-nebula-100 shadow-sm">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium">
          {label}
        </label>
      )}
      <input
        {...rest}
        id={id}
        className="block w-full text-strong focus:placeholder:text-disabled border-none focus:ring-0 p-0 placeholder:text-placeholder text-body-md"
        onChange={filterInput}
        ref={inputRef}
      />
    </div>
  );
};
