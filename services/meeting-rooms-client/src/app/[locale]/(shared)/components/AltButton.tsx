import { Button, IButtonProps } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';

interface AltButtonProps extends IButtonProps {
  isLoading?: boolean;
}

export const AltButton = ({ isLoading = false, label, icon, children, ...props }: AltButtonProps) => {
  const { t } = useTranslation();
  return (
    <Button
      {...props}
      icon={icon}
      label={isLoading ? t('browse:loading') : label}
      className=''
    >
      {children}
    </Button>
  );
}; 