import { CancellationPoliciesEnum } from '@/app/[locale]/browse/enums/cancellation-policies.enum';
import { CANCELLATION_POLICIES_MODAL_DESCRIPTIONS } from '@/app/[locale]/browse/constants/cancellation-policies';
import { useTranslation } from 'react-i18next';

interface IProps {
  cancellationPolicy: CancellationPoliciesEnum;
  className?: string;
}

export const CancellationPolicy = ({ cancellationPolicy, className }: IProps) => {
  const { t } = useTranslation();

  const policy = CANCELLATION_POLICIES_MODAL_DESCRIPTIONS.find(policy => policy.name === cancellationPolicy);

  if (!policy) {
    return null;
  }

  return (
    <>
      <p className="text-strong desktop:text-default text-display-xs font-medium mb-2">{t(policy.title)}</p>

      {policy.descriptions.map((description, index) => (
        <p
          key={index}
          className={`text-body-md desktop:text-body-sm text-default ${index !== policy.descriptions.length - 1 ? 'mb-6' : ''} ${className}`}
        >
          {t(description)}
        </p>
      ))}
    </>
  );
};
