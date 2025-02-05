import { IconProps } from '@/app/[locale]/(shared)/interfaces/IconProps';

export const MinusIcon = ({ fill }: IconProps) => {
  return (
    <svg width="100%" height="100%" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.54199 9.99805C3.54199 9.65287 3.82181 9.37305 4.16699 9.37305H15.8337C16.1788 9.37305 16.4587 9.65287 16.4587 9.99805C16.4587 10.3432 16.1788 10.623 15.8337 10.623H4.16699C3.82181 10.623 3.54199 10.3432 3.54199 9.99805Z"
        fill={fill}
      />
    </svg>
  );
};
