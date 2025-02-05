import { cva } from 'class-variance-authority';
import { ButtonHTMLAttributes, cloneElement, ReactElement } from 'react';
import classNames from 'classnames';
import { IconProps } from '@/app/[locale]/(shared)/interfaces/IconProps';
import { BASE_GREEN_COLORS, BASE_RED_COLORS, MIDNIGHT_COLORS, NEBULA_COLORS } from '@/design-system/_colors';
import { getIconFill } from '@/app/[locale]/(shared)/utils/getIconFill.util';

interface IIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'xxs' | 'xs' | 'sm' | 'regular' | 'lg';
  buttonType?: 'primary' | 'secondary' | 'tertiary' | 'link';
  icon?: ReactElement;
  fill?: 'strong' | 'default' | 'red' | 'green' | 'white';
}

export const IconButton = ({
  size = 'sm',
  icon,
  buttonType = 'primary',
  className,
  fill = 'strong',
  ...rest
}: IIconButtonProps) => {
  const buttonStyles = cva([`rounded-full flex items-center justify-center focus-visible:outline-nebula-400 `], {
    variants: {
      size: {
        xxs: 'p-1 w-5 h-5',
        xs: 'p-1.5 w-7 h-7',
        sm: 'p-2.5 w-10 h-10',
        regular: 'p-2 w-10 h-10',
        lg: 'p-3 w-12 h-12'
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
  const strokeFill = getIconFill(fill);

  return (
    <button {...rest} type="button" className={style}>
      {icon && cloneElement(icon as ReactElement<IconProps>, { fill: strokeFill.fill })}
    </button>
  );
};
