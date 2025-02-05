import { cva } from 'class-variance-authority';
import { ButtonHTMLAttributes } from 'react';
import classNames from 'classnames';

interface IIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'xxs' | 'xs' | 'sm' | 'regular' | 'lg';
  buttonType?: 'primary' | 'secondary' | 'tertiary' | 'link';
  icon?: string;
}

export const IconButton = ({
  size = 'regular',
  icon,
  buttonType = 'primary',
  className,
  ...rest
}: IIconButtonProps) => {
  const buttonStyles = cva([`rounded-full flex items-center justify-center`], {
    variants: {
      size: {
        xxs: 'p-1 w-[20px] h-[20px]',
        xs: 'p-1.5 w-[24px] h-[24px]',
        sm: 'p-2 w-[32px] h-[32px]',
        regular: 'p-2.5 w-[40px] h-[40px]',
        lg: 'p-3 w-[48px] h-[48px]'
      },
      buttonType: {
        primary: 'bg-nebula-950 text-white tablet:hover:bg-nebula active:bg-nebula-950 disabled:bg-nebula-200',
        secondary:
          'bg-white border border-nebula-100 text-default tablet:hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        tertiary:
          'bg-slate-100 border-none text-default tablet:hover:bg-slate-200 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        link: 'bg-transparent text-default tablet:hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200'
      }
    }
  });

  const style = classNames(buttonStyles({ size, buttonType }), className);

  return (
    <button {...rest} type="button" className={style}>
      {icon && <img src={`/icons/${icon}`} alt="" />}
    </button>
  );
};
