'use client';

import React, { useContext } from 'react';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import { CancellationPolicies } from '@/app/[locale]/browse/components/CancellationPolicies';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { Modal } from '@/app/[locale]/(shared)/components/Modal';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';

export const CancellationPolicyModal = () => {
  const { t } = useTranslation();
  const { isCancellationPolicyModalOpen, setIsCancellationPolicyModalOpen } = useContext(FiltersContext);
  const isMobile = useIsMobile();

  const footer = (
    <div className="px-6 py-3 border-t">
      <Button className="ml-auto" onClick={() => setIsCancellationPolicyModalOpen(false)} label={t('common:close')} />
    </div>
  );

  const mobileModal = (
    <Dialog
      open={isCancellationPolicyModalOpen}
      onClose={() => setIsCancellationPolicyModalOpen(false)}
      className="relative z-50 animate-fade-in"
    >
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 h-full p-6">
        <div className="flex h-full items-end justify-center text-center sm:items-center">
          <DialogPanel
            transition
            className="w-full relative transform rounded-md bg-white text-left transition-all flex flex-col tablet:w-[500px] tablet:h-[500px] h-full"
          >
            {/*Header*/}
            <div className="py-4 pl-6 pr-4 border-b flex items-center">
              <p className="text-label-md text-strong leading-4 font-semibold">
                {t('browse:cancellationPolicies.titleSingular')}
              </p>
              <IconButton
                className="ml-auto"
                onClick={() => setIsCancellationPolicyModalOpen(false)}
                icon={<CloseIcon />}
                size="regular"
                buttonType="link"
              />
            </div>

            {/*Content*/}
            <div className="flex-grow overflow-y-auto">{<CancellationPolicies />}</div>

            {/*Footer*/}
            {footer}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );

  const desktopModal = (
    <Modal
      size="md"
      content={<CancellationPolicies />}
      title={t('browse:cancellationPolicies.titleSingular')}
      footer={footer}
      isOpen={isCancellationPolicyModalOpen}
      onClose={() => setIsCancellationPolicyModalOpen(false)}
    />
  );

  return isMobile ? mobileModal : desktopModal;
};
