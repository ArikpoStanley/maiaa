import { forwardRef, ButtonHTMLAttributes, cloneElement, ReactElement } from 'react';
import { cva } from 'class-variance-authority';
import classNames from 'classnames';
import { getIconFill } from '@/app/[locale]/(shared)/utils/get-icon-fill';
import { IconProps } from '@/app/[locale]/(shared)/interfaces/IconProps';

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'regular' | 'lg' | 'xs';
  buttonType?: 'primary' | 'secondary' | 'tertiary' | 'link' | 'opacity' | 'stroke';
  label?: string;
  icon?: ReactElement | React.ReactNode;
  iconFill?: 'strong' | 'default' | 'red' | 'green' | 'white';
  fluid?: boolean;
  iconSuffix?: boolean
}

export const Button = forwardRef<HTMLButtonElement, IButtonProps>(
  (
    {
      size = 'regular',
      buttonType = 'primary',
      type = 'button',
      iconFill = 'strong',
      icon,
      label,
      fluid,
      className,
      disabled,
      iconSuffix = false,
      ...rest
    },
    ref
  ) => {
    const buttonStyles = cva([`rounded-full flex ${iconSuffix && 'flex-row-reverse'} items-center justify-center font-medium focus:outline-nebula-400`], {
      variants: {
        size: {
          xs: 'py-2.5 px-4 text-body-sm h-[40px]',
          sm: 'py-2 px-3 text-label-xs h-[34px]',
          regular: 'py-3 tablet:py-2.5 px-5 tablet:px-4 text-label-sm leading-6 tablet:leading-5 h-12 tablet:h-10',
          lg: 'py-3 px-5 text-label-sm leading-6 h-12'
        },
        buttonType: {
          primary: `bg-nebula-950 text-white hover:bg-nebula active:bg-nebula tablet:active:bg-nebula-950 disabled:bg-nebula-200`,
          secondary:
            'bg-white border border-nebula-100 text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
          tertiary:
            'bg-nebula-950 bg-opacity-40 text-white hover:bg-white hover:bg-opacity-10 active:bg-white active:bg-opacity-20 disabled:bg-nebula-950',
          link: 'bg-transparent text-default hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200',
          opacity:
            'bg-nebula-950 bg-opacity-40 text-white hover:bg-nebula-950 hover:bg-opacity-60 active:bg-nebula-950 active:bg-opacity-80 disabled:bg-nebula-950',
          stroke:
            'border border-white text-white bg-transparent hover:text-neutral-300 hover:border-neutral-300 active:text-neutral-200 active:border-neutral-200 active:box-shadow-button'
        },
        fluid: {
          true: 'w-full'
        }
      }
    });

    let styles = classNames(buttonStyles({ size, buttonType, fluid }), className);

    if (disabled) {
      styles = classNames(styles, 'pointer-events-none');
    }

    const strokeFill = getIconFill(iconFill);

    return (
      <button {...rest} type={type} className={styles} disabled={disabled} ref={ref}>
        {icon && cloneElement(icon as ReactElement<IconProps>, { fill: strokeFill.fill })}
        {label && <span className={`ml-${icon ? '2' : '0'}`}>{label}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
