import { Button } from '@ui/Button';
import { useTranslation } from 'react-i18next';
import { SocialProvidersEnum } from '@/enums/social-providers.enum';

interface ISocialProviderButtonsProps {
  onClick: (provider: SocialProvidersEnum) => void;
}

export const SocialProviderButtons = ({ onClick }: ISocialProviderButtonsProps) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="flex gap-2">
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Apple)}
          icon="apple.svg"
          label={t('authentication:apple')}
        />
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Google)}
          icon="google.svg"
          label={t('authentication:google')}
        />
      </div>

      <div className="flex gap-2 mt-2">
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Linkedin)}
          icon="linkedin.svg"
          label={t('authentication:linkedin')}
        />
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Microsoft)}
          icon="microsoft.svg"
          label={t('authentication:microsoft')}
        />
      </div>
    </>
  );
};
