import { ButtonHTMLAttributes } from 'react';

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string | React.ReactNode;
}

export const OutlineButton = ({ label, className, ...rest }: IProps) => {
  return (
    <button
      {...rest}
      type="button"
      className={
        ' rounded-full flex items-center justify-center focus:outline-nebula-400 bg-white border border-nebula-100 text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200 ' +
        className
      }
    >
      {label}
    </button>
  );
};
