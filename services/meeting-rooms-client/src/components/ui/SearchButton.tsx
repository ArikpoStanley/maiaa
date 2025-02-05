import { ButtonHTMLAttributes } from 'react';

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export const SearchButton = ({ label, className, ...rest }: IProps) => {
  return (
    <button
      {...rest}
      type="button"
      className={
        'py-3 tablet:py-2.5 px-5 tablet:px-4 text-label-sm leading-6 tablet:leading-5 rounded-full flex items-center justify-center focus:outline-nebula-400 bg-white border border-nebula-100 text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200 ' +
        className
      }
    >
      {label}
    </button>
  );
};
