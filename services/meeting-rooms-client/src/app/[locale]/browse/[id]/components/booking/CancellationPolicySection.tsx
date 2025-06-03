import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SpaceCancellationPolicyModal from './SpaceCancellationPolicyModal';

type CancellationPoliciesType = 'Flexible' | 'Moderate' | 'Firm' | 'Strict';

const CancellationPolicySection = ({ policyType }: { policyType: CancellationPoliciesType }) => {
  const { t } = useTranslation();
  const [isCancellationPolicyModalOpen, setIsCancellationPolicyModalOpen] = useState(false);

  const closePolicyModal = () => {
    setIsCancellationPolicyModalOpen(false);
    // console.log('Modal state', isCancellationPolicyModalOpen);
  };

  const openPolicyModal = () => {
    setIsCancellationPolicyModalOpen(true);
    // console.log('Modal state', isCancellationPolicyModalOpen);
  };

  return (
    <div>
      <h6 className="text-body-sm font-semibold text-strong mb-4 ">{t('browse:booking.cancellationPolicy')}</h6>

      <div className="text-body-sm font-semibold text-strong mb-2">{policyType}</div>

      <div className="text-body-sm text-default mb-2">
        <span className="font-medium text-strong"> Free cancellation before May 1, 2025.</span> Cancel before arriving
        on May 8 for a partial refund.
      </div>

      <span className="text-body-sm text-link font-medium cursor-pointer" onClick={openPolicyModal}>
        {t('browse:booking.learnMore')}
      </span>

      <SpaceCancellationPolicyModal modalIsOpen={isCancellationPolicyModalOpen} closeModal={closePolicyModal} />
    </div>
  );
};

export default CancellationPolicySection;
