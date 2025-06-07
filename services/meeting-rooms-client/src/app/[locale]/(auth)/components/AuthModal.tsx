import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { ReactElement } from 'react';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import classNames from 'classnames';
import { ChevronLeftIcon } from '@/app/[locale]/(shared)/icons/ChevronLeftIcon';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';

interface IProps {
  isOpen: boolean;
  showBackButton?: boolean;
  showCloseButton?: boolean;
  onClose: () => void;
  onGoBack?: () => void;
  title?: string;
  subtitle?: string;
  body?: ReactElement;
}

export const AuthModal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  body,
  showBackButton,
  onGoBack,
  showCloseButton
}: IProps) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50 animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center text-center sm:items-center">
          <DialogPanel
            transition
            className={classNames(
              'tablet:w-[368px] relative transform sm:overflow-y-scroll tablet:overflow-y-hidden h-lvh tablet:h-fit w-full tablet:rounded-2xl bg-white py-10 px-8 text-left shadow-xl transition-all sm:w-auto',
              {
                'pt-16': showBackButton
              }
            )}
          >
            {/* {showBackButton && (
              <div className="absolute left-0 top-0 pl-4 pt-4">
                <IconButton onClick={() => onGoBack && onGoBack()} icon={<ChevronLeftIcon />} size="regular" buttonType="link" />
              </div>
            )} */}
            {showCloseButton && (
              <div className="absolute right-0 top-0 pr-4 pt-4">
                <IconButton onClick={onClose} icon={<CloseIcon />} size="regular" buttonType="link" />
              </div>
            )}

            {title && <DialogTitle className="text-strong text-display-sm font-semibold">{title}</DialogTitle>}
            {subtitle && <p className="text-default mt-2 text-body-md">{subtitle}</p>}
            {body && <div className="mt-6">{body}</div>}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
