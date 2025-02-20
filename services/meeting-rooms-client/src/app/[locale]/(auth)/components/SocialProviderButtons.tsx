import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { SocialProvidersEnum } from '@/app/[locale]/(auth)/enums/social-providers.enum';
import { AppleIcon } from '@/app/[locale]/(shared)/icons/AppleIcon';
import { GoogleIcon } from '@/app/[locale]/(shared)/icons/GoogleIcon';
import { LinkedinIcon } from '@/app/[locale]/(shared)/icons/LinkedinIcon';
import { MicrosoftIcon } from '@/app/[locale]/(shared)/icons/MicrosoftIcon';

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
          icon={<AppleIcon />}
          label={t('authentication:apple')}
        />
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Google)}
          icon={<GoogleIcon />}
          label={t('authentication:google')}
        />
      </div>

      <div className="flex gap-2 mt-2">
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Linkedin)}
          icon={<LinkedinIcon />}
          label={t('authentication:linkedin')}
        />
        <Button
          fluid
          buttonType="secondary"
          className="text-strong"
          onClick={() => onClick(SocialProvidersEnum.Microsoft)}
          icon={<MicrosoftIcon />}
          label={t('authentication:microsoft')}
        />
      </div>
    </>
  );
};
