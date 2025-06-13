import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OtpCode } from '../../(auth)/components/OtpCode';

interface ConfirmNewEmailModalProps {
  modalIsOpen: boolean;
  closeModal: () => void;
}

const ConfirmNewEmailModal = ({ modalIsOpen, closeModal }: ConfirmNewEmailModalProps) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <Dialog open={modalIsOpen} onClose={closeModal} className="relative z-[99] animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 h-full p-6">
        <div className="flex h-full justify-center text-center items-center">
          <DialogPanel
            transition
            className="relative transform rounded-[16px] py-10 pt-16 px-8 bg-white text-left transition-all flex flex-col w-full max-w-[368px] h-auto tablet:h-[410px]"
          >
            <div className="relative">
              <div className="absolute"></div>

              <div className="w-[304px] ">
                <h6 className="text-strong font-semibold text-[28px] leading-[36px] w-full ">
                  {t('authentication:confirmYourEmail')}
                </h6>
                <p className="text-default text-body-md mt-2">{t('authentication:confirmYourEmailDescription')}</p>

                <div className="mt-2">
                  <OtpCode onChange={() => {}} isOtpValid isFormSubmitted={false} />
                </div>

                <p className={'text-default text-label-sm mt-4'}>
                  {t('authentication:enterTheCode')} <span className="font-semibold">will@maiaa.com</span>
                </p>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default ConfirmNewEmailModal;
