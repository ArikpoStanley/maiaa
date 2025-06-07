import React, { ButtonHTMLAttributes } from 'react';
import { CloseIcon } from '../icons/CloseIcon';

interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

const CloseButton = ({ ...rest }: CloseButtonProps) => {
  return (
    <button
      className="h-10 w-10 p-2.5 rounded-full border border-slate-100 bg-white focus:outline-nebula-400 text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200 "
      {...rest}
    >
      <CloseIcon fill="#545679" />
    </button>
  );
};

export default CloseButton;
