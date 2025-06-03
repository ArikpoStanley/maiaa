import React from 'react';
import { CANCELLATION_POLICIES_MODAL_DESCRIPTIONS } from '../../../constants/cancellation-policies';
import { useTranslation } from 'react-i18next';

const PolicyModalContent = () => {
  const { t } = useTranslation();

  return (
    <div className="p-6 tablet:p-8">
      <div>
        {CANCELLATION_POLICIES_MODAL_DESCRIPTIONS.slice(0, 1).map((policy, policyIndex) => {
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

      <div className='h-px w-full my-6 bg-slate-100' />
      <div>
        <div className='text-label-md font-medium mb-2 text-strong'>
            Your booking
        </div>
      </div>

      <div className='space-y-4'>
        <div className='flex gap-12'>
            <div className='max-w-[150px] w-full '>
                <div className='text-strong font-semibold text-body-sm mb-px'>Before</div>
                <div className='flex text-strong text-body-sm flex-col space-y-px'>
                    <span>May 1, 2025</span>
                    <span>9:00</span>
                </div>
            </div>
            <div className=' '>
                <div className='text-strong font-semibold text-body-sm mb-px'>Full refund</div>
                <div className=' text-strong text-body-sm'>
                    <span>Receive 100% of what was paid</span>
                </div>
            </div>
        </div>
        
        <div className='flex gap-12'>
            <div className='max-w-[150px] w-full '>
                <div className='text-strong font-semibold text-body-sm mb-px'>Before</div>
                <div className='flex text-strong text-body-sm flex-col space-y-px'>
                    <span>May 1, 2025</span>
                    <span>9:00</span>
                </div>
            </div>
            <div className=' '>
                <div className='text-strong font-semibold text-body-sm mb-px'>No refund</div>
                <div className=' text-strong text-body-sm'>
                    <span>The booking is non-refundable</span>
                </div>
            </div>
        </div>
      </div>

      <div className='h-px w-full my-6 bg-slate-100' />
      <div>
        <div className='text-label-md font-medium mb-2 text-strong'>
            Experiences, meals and other add-ons
        </div>
      </div>

      <div className='space-y-4'>
        <div className='flex gap-12'>
            <div className='max-w-[150px] w-full '>
                <div className='text-strong font-semibold text-body-sm mb-px'>Before</div>
                <div className='flex text-strong text-body-sm flex-col space-y-px'>
                    <span>May 1, 2025</span>
                    <span>9:00</span>
                </div>
            </div>
            <div className=' '>
                <div className='text-strong font-semibold text-body-sm mb-px'>Full refund</div>
                <div className=' text-strong text-body-sm'>
                    <span>Receive 100% of what was paid</span>
                </div>
            </div>
        </div>
        
        <div className='flex gap-12'>
            <div className='max-w-[150px] w-full '>
                <div className='text-strong font-semibold text-body-sm mb-px'>Before</div>
                <div className='flex text-strong text-body-sm flex-col space-y-px'>
                    <span>May 1, 2025</span>
                    <span>9:00</span>
                </div>
            </div>
            <div className=' '>
                <div className='text-strong font-semibold text-body-sm mb-px'>No refund</div>
                <div className=' text-strong text-body-sm'>
                    <span>Options are non-refundable</span>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default PolicyModalContent;
