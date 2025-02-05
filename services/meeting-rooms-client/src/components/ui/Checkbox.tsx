import React, { InputHTMLAttributes } from 'react';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = ({ id, label, ...rest }: IProps) => {
  return (
    <div className="flex items-center">
      <input
        id={id}
        className={
          'border-[1.5px] w-4 h-4 border-slate-300 rounded focus:ring-0 focus:outline-1 focus:outline-nebula-400 checked:hover:bg-nebula checked:focus:bg-nebula checked:bg-nebula'
        }
        type="checkbox"
        {...rest}
      />
      {label && (
        <label htmlFor={id} className="text-body-md tablet:text-body-sm cursor-pointer text-strong ml-2">
          {label}
        </label>
      )}
    </div>
  );
};
