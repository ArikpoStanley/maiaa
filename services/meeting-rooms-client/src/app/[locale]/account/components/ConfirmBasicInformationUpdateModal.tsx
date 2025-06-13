import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface ConfirmBasicInformationUpdateModalProps {
  modalIsOpen: boolean;
  closeModal: () => void;
}

const ConfirmBasicInformationUpdateModal = ({ modalIsOpen, closeModal }: ConfirmBasicInformationUpdateModalProps) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <Dialog open={modalIsOpen} onClose={closeModal} className="relative z-[99] animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 h-full p-6">
        <div className="flex h-full justify-center text-center items-center">
          <DialogPanel
            transition
            className="relative transform rounded-[16px] py-10 px-8 bg-white text-left transition-all flex flex-col w-full max-w-[368px] h-[236px]"
          >
            <div className="w-[304px] ">
              <h6 className="text-strong font-semibold text-[28px] leading-[36px] w-full ">Success!</h6>

              <p className="pt-2 mb-6 text-default text-body-md leading-[24px] h-[48px] ">
                Your account details have been updated and saved.
              </p>

              <Button buttonType="primary" size="xs" className="!w-full" label="Continue" onClick={closeModal} />
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default ConfirmBasicInformationUpdateModal;
