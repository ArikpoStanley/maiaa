import { cva } from 'class-variance-authority';
import Image from 'next/image';
import { ButtonHTMLAttributes } from 'react';
import classNames from 'classnames';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'regular' | 'lg';
  buttonType?: 'primary' | 'secondary' | 'link';
  label?: string;
  icon?: string;
  fluid?: boolean;
  withOpacity?: boolean;
}

export const Button = ({
  size = 'regular',
  buttonType = 'primary',
  type = 'button',
  icon,
  label,
  fluid,
  className,
  withOpacity,
  ...rest
}: IButtonProps) => {
  const buttonStyles = cva([`rounded-full flex items-center justify-center font-medium focus:outline-nebula-400`], {
    variants: {
      size: {
        sm: 'py-2 px-3 text-label-xs',
        regular: 'py-3 tablet:py-2.5 px-5 tablet:px-4 text-label-sm leading-6 tablet:leading-5',
        lg: 'py-3 px-5 text-label-sm leading-6'
      },
      buttonType: {
        primary: `${withOpacity ? 'bg-[rgba(46,46,61,0.4)]' : 'bg-nebula-950'} text-white hover:bg-nebula active:bg-nebula disabled:bg-nebula-200`,
        secondary:
          'bg-white border border-nebula-100 text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        link: 'bg-transparent text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200'
      },
      fluid: {
        true: 'w-full'
      }
    }
  });

  const styles = classNames(buttonStyles({ size, buttonType, fluid }), className);

  return (
    <button {...rest} type={type} className={styles}>
      {icon && <Image width={20} height={20} src={`icons/${icon}`} alt={'icon'} />}
      {label && (
        <span className={`ml-${icon ? '2' : '0'}`}>{label}</span>
      )}
    </button>
  );
};
