import { IconProps } from '@/app/[locale]/(shared)/interfaces/IconProps';

export const MenuIcon = ({ fill }: IconProps) => {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.16638 7.9991C3.16638 7.53887 3.53948 7.16577 3.99972 7.16577H19.9997C20.46 7.16577 20.833 7.53887 20.833 7.9991C20.833 8.45934 20.46 8.83244 19.9997 8.83244H3.99972C3.53948 8.83244 3.16638 8.45934 3.16638 7.9991ZM3.16638 15.9991C3.16638 15.5389 3.53948 15.1658 3.99972 15.1658H19.9997C20.46 15.1658 20.833 15.5389 20.833 15.9991C20.833 16.4593 20.46 16.8324 19.9997 16.8324H3.99972C3.53948 16.8324 3.16638 16.4593 3.16638 15.9991Z"
        fill={fill}
      />
    </svg>
  );
};
