import { cva } from 'class-variance-authority';
import React, { ReactElement } from 'react';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { DialogContent } from 'next/dist/client/components/react-dev-overlay/internal/components/Dialog';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';

interface IProps {
  size: 'sm' | 'md' | 'lg';
  content?: ReactElement;
  footer?: ReactElement;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  onContinue?: () => void;
  heightFitContent?: boolean;
  hideFooter?: boolean;
}

export const Modal = ({
  size,
  title,
  isOpen,
  onClose,
  onContinue,
  content,
  footer,
  heightFitContent = false,
  hideFooter
}: IProps) => {
  const { t } = useTranslation();
  const modalStyles = cva(
    [`w-full relative transform tablet:rounded-md bg-white text-left transition-all flex flex-col`],
    {
      variants: {
        size: {
          sm: 'tablet:w-[500px] tablet:h-[500px]',
          md: 'tablet:w-[674px] tablet:h-[788px]',
          lg: 'tablet:w-[1023px] tablet:h-[788px]'
        },
        heightFitContent: {
          true: '!h-fit rounded-t-lg',
          false: 'h-full'
        }
      }
    }
  );

  const styles = modalStyles({ size, heightFitContent });

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50 animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 w-screen">
        <div className="flex h-full items-end justify-center text-center sm:items-center">
          <DialogPanel transition className={styles}>
            {/*Header*/}
            <div className="py-3 pl-6 pr-4 border-b flex items-center">
              <p className="text-label-md text-strong font-semibold">{title}</p>
              <IconButton className="ml-auto" onClick={onClose} icon={<CloseIcon />} size="regular" buttonType="link" />
            </div>

            {/*Content*/}
            <DialogContent className="flex-grow overflow-y-auto">{content}</DialogContent>

            {/*Footer*/}
            {footer
              ? footer
              : !hideFooter && (
                  <div className="py-4 pl-6 pr-4 flex gap-4 justify-end">
                    <Button buttonType="secondary" onClick={onClose} label={t('common:cancel')} />
                    <Button buttonType="primary" onClick={onContinue} label={t('common:done')} />
                  </div>
                )}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
