import { Button, IButtonProps } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';

interface LoadingButtonProps extends IButtonProps {
  isLoading?: boolean;
}

export const LoadingButton = ({ isLoading = false, label, icon, children, ...props }: LoadingButtonProps) => {
  const { t } = useTranslation();
  return (
    <Button
      {...props}
      icon={icon}
      label={isLoading ? t('browse:loading') : label}
      className='w-[165px] tablet:w-[155px]'
    >
      {children}
    </Button>
  );
}; 