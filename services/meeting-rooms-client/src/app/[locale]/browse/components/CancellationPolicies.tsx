import {
  CANCELLATION_POLICIES,
  CANCELLATION_POLICIES_MODAL_DESCRIPTIONS
} from '@/app/[locale]/browse/constants/cancellation-policies';
import { useTranslation } from 'react-i18next';

export const CancellationPolicies = () => {
  const { t } = useTranslation();

  return (
    <div className="p-6 tablet:p-8">
      {CANCELLATION_POLICIES_MODAL_DESCRIPTIONS.map((policy, policyIndex) => {
        const isLastPolicy = policyIndex === CANCELLATION_POLICIES_MODAL_DESCRIPTIONS.length - 1;

        return (
          <div key={policy.title} className={`${!isLastPolicy ? 'mb-6 tablet:mb-8' : ''}`}>
            <p className="text-label-md font-medium mb-2 text-strong">{t(policy.title)}</p>
            {policy.descriptions.map((description, descriptionIndex) => {
              const isLastDescription = descriptionIndex === policy.descriptions.length - 1;

              return (
                <p key={descriptionIndex} className={`text-body-sm text-strong ${!isLastDescription ? 'mb-5' : ''}`}>
                  {t(description)}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
