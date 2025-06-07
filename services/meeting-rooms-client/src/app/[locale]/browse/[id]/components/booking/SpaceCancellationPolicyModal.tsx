import { Button } from '@/app/[locale]/(shared)/components/Button';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { Modal } from '@/app/[locale]/(shared)/components/Modal';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CancellationPolicies } from '../../../components/CancellationPolicies';
import PolicyModalContent from './PolicyModalContent';

interface SpaceCancellationPolicyModalProps {
  modalIsOpen: boolean;
  closeModal: () => void;
}

const SpaceCancellationPolicyModal = ({ modalIsOpen, closeModal }: SpaceCancellationPolicyModalProps) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const footer = (
    <div className="px-6 py-3 border-t">
      <Button className="ml-auto" onClick={closeModal} label={t('common:close')} />
    </div>
  );

  const mobileModal = (
    <Dialog open={modalIsOpen} onClose={closeModal} className="relative z-[99] animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 h-full p-6">
        <div className="flex h-full items-end justify-center text-center sm:items-center">
          <DialogPanel
            transition
            className="w-full relative transform rounded-md bg-white text-left transition-all flex flex-col tablet:w-[620px] tablet:h-[500px] h-full"
          >
            {/*Header*/}
            <div className="py-4 pl-6 pr-4 border-b flex items-center">
              <p className="text-label-md text-strong leading-4 font-semibold">
                {t('browse:cancellationPolicies.titleSingular')}
              </p>
              <IconButton
                className="ml-auto"
                onClick={closeModal}
                icon={<CloseIcon />}
                size="regular"
                buttonType="link"
              />
            </div>

            {/*Content*/}
            <div className="flex-grow overflow-y-auto">
              <PolicyModalContent />
            </div>

            {/*Footer*/}
            {footer}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );

  const desktopModal = (
    <Dialog open={modalIsOpen} onClose={closeModal} className="relative z-[99] animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 h-full p-6">
        <div className="flex h-full items-end justify-center text-center sm:items-center">
          <DialogPanel
            transition
            className="w-full relative transform rounded-md bg-white text-left transition-all flex flex-col max-w-[660px] h-full"
          >
            {/*Header*/}
            <div className="py-4 pl-6 pr-4 border-b flex items-center">
              <p className="text-label-md text-strong leading-4 font-semibold">
                {t('browse:cancellationPolicies.titleSingular')}
              </p>
              <IconButton
                className="ml-auto"
                onClick={closeModal}
                icon={<CloseIcon />}
                size="regular"
                buttonType="link"
              />
            </div>

            {/*Content*/}
            <div className="flex-grow overflow-y-auto">
              <PolicyModalContent />
            </div>

            {/*Footer*/}
            {footer}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );

  // const desktopModal = (
  //   <div className="z-[99] ">
  //     <Modal
  //       size="md"
  //       content={<CancellationPolicies />}
  //       title={t('browse:cancellationPolicies.titleSingular')}
  //       footer={footer}
  //       isOpen={modalIsOpen}
  //       onClose={closeModal}
  //     />
  //   </div>
  // );

  return isMobile ? mobileModal : desktopModal;
};

export default SpaceCancellationPolicyModal;
