import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '@/app/[locale]/(shared)/icons/ChevronRightIcon';

interface IProps {
  orientation?: 'up' | 'down' | 'left' | 'right';
}

export const Chevron = ({ orientation }: IProps) => {
  return orientation === 'left' ? <ChevronLeftIcon /> : <ChevronRightIcon />;
};
