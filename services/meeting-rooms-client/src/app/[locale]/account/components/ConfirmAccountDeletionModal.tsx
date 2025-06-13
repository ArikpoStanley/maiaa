import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface ConfirmAccountDeletionModalProps {
  modalIsOpen: boolean;
  closeModal: () => void;
}

const ConfirmAccountDeletionModal = ({ modalIsOpen, closeModal }: ConfirmAccountDeletionModalProps) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <Dialog open={modalIsOpen} onClose={closeModal} className="relative z-[99] animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 h-full p-6">
        <div className="flex h-full justify-center text-center items-center">
          <DialogPanel
            transition
            className="relative transform rounded-[16px] py-10 px-8 bg-white text-left transition-all flex flex-col w-full max-w-[368px] h-auto tablet:h-[260px]"
          >
            <div className="w-[304px] ">
              <h6 className="text-strong font-semibold text-[28px] leading-[36px] w-full ">Are you sure you?</h6>

              <p className="pt-2 mb-6 text-default text-body-md leading-[24px] h-[72px] ">
                This will permanently delete your account and any related data.{' '}
                <span className="font-semibold"> {t('account:form.loginAndSecurity.finalWarning')}</span>
              </p>

              <div className="flex gap-6">
                <Button buttonType="secondary" size="xs" className="!w-[83px] " label="Cancel" onClick={closeModal} />
                <button className="bg-[#EF4444] px-4 py-2.5 rounded-full h-[40px] text-body-sm hover:bg-primary text-white font-medium text-center w-full">
                    Yes, delete my account
                </button>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default ConfirmAccountDeletionModal;
