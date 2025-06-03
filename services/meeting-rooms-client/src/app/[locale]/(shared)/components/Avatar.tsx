import Image from 'next/image';
import { cva } from 'class-variance-authority';
import classNames from 'classnames';

interface IAvatarProps {
  size?: 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl';
  src?: string;
  alt?: string;
  initials?: string;
  className?: string;
  onClick?: () => void;
}

export const Avatar = ({ size = 'md', src, alt, initials = '', className, onClick }: IAvatarProps) => {
  const avatarStyles = cva(['flex items-center justify-center rounded-full overflow-hidden font-medium text-center'], {
    variants: {
      size: {
        'xxs': 'w-4 h-4 text-[8px]',
        'xs': 'w-6 h-6 text-xs',
        'sm': 'w-8 h-8 text-sm',
        'md': 'w-10 h-10 text-base',
        'lg': 'w-12 h-12 text-lg',
        'xl': 'w-14 h-14 text-xl',
        '2xl': 'w-16 h-16 text-2xl',
        '4xl': 'w-20 h-20 text-4xl'
      }
    }
  });

  const styles = classNames(avatarStyles({ size }), className);

  const getImageSize = () => {
    switch (size) {
      case 'xxs':
        return 16;
      case 'xs':
        return 24;
      case 'sm':
        return 32;
      case 'md':
        return 40;
      case 'lg':
        return 48;
      case 'xl':
        return 56;
      case '2xl':
        return 64;
      default:
        return 20;
    }
  };

  return (
    <div className={styles} onClick={onClick}>
      {src ? (
        <Image
          src={src}
          alt={alt || 'Avatar'}
          className="rounded-full"
          width={getImageSize()}
          height={getImageSize()}
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-slate-100 text-slate-500">{initials}</div>
      )}
    </div>
  );
};
