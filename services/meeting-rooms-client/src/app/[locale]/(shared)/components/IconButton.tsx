import { cva } from 'class-variance-authority';
import { ButtonHTMLAttributes, cloneElement, ReactElement, useState } from 'react';
import classNames from 'classnames';
import { IconProps } from '@/app/[locale]/(shared)/interfaces/IconProps';
import { getIconFill } from '@/app/[locale]/(shared)/utils/get-icon-fill';

interface IIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'xxs' | 'xs' | 'tiny' | 'sm' | 'regular' | 'lg' | 'allTen';
  buttonType?: 'primary' | 'secondary' | 'tertiary' | 'link' | 'homepage' | 'opacity' | 'stroke' | 'saved';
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
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isButtonPressed, setIsButtonPressed] = useState(false);

  const buttonStyles = cva([`rounded-full flex items-center justify-center focus-visible:outline-nebula-400 `], {
    variants: {
      size: {
        xxs: 'p-1 w-5 h-5',
        xs: 'p-1.5 w-7 h-7',
        tiny: 'p-2 w-8 h-8',
        sm: 'p-2.5 w-10 h-10',
        regular: 'p-2 w-10 h-10',
        allTen: 'p-2.5 w-10 h-10',
        lg: 'p-3 w-12 h-12'
      },
      buttonType: {
        primary: 'bg-nebula-950 text-white hover:bg-nebula active:bg-nebula-950 disabled:bg-nebula-200',
        secondary:
          'bg-white border border-nebula-100 text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        saved:
          'bg-gray-100 border-nebula-100 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] border text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        tertiary:
          'bg-slate-100 border-none text-default hover:bg-slate-200 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        link: 'bg-transparent text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
        homepage: 'bg-transparent hover:bg-white hover:bg-opacity-10 active:bg-white active:bg-opacity-20',
        opacity:
          'bg-nebula-950 bg-opacity-40 text-white hover:bg-nebula-950 hover:bg-opacity-60 active:bg-nebula-950 active:bg-opacity-80 disabled:bg-nebula-950',
        stroke:
          'border border-white text-white bg-transparent hover:text-neutral-300 hover:border-neutral-300 active:text-neutral-200 active:border-neutral-200 active:box-shadow-button'
      }
    }
  });

  const style = classNames(buttonStyles({ size, buttonType }), className);
  let strokeFill = getIconFill(fill);

  if (buttonType === 'stroke') {
    strokeFill = { fill: isButtonPressed ? '#e5e5e5' : isButtonHovered ? '#d4d4d4' : 'white' };
  }

  return (
    <button
      onMouseEnter={() => setIsButtonHovered(true)}
      onMouseLeave={() => setIsButtonHovered(false)}
      onMouseDown={() => setIsButtonPressed(true)}
      onMouseUp={() => setIsButtonPressed(false)}
      {...rest}
      type="button"
      className={style}
    >
      {icon && cloneElement(icon as ReactElement<IconProps>, { fill: strokeFill.fill })}
    </button>
  );
};
