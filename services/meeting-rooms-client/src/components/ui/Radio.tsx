import { cva } from 'class-variance-authority';
import React from 'react';

interface IRadioProps {
  checked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  name?: string;
  value?: string;
}

export const Radio = ({ size = 'md', ...rest }: IRadioProps) => {
  const radioStyles = cva(['border-2 border-slate-300 rounded-full focus:ring-0 checked:bg-nebula'], {
    variants: {
      size: {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6'
      }
    }
  });

  const className = radioStyles({ size });

  return (
    <div>
      <input className={className} type="radio" {...rest} />
    </div>
  );
};
