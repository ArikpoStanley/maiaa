import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { useContext, useRef } from 'react';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';

interface IProps {
  closeDropdown: () => void;
}

export const NotLoggedInDropdown = ({ closeDropdown }: IProps) => {
  const { setAuthModalOpen } = useContext(AuthenticationContext);
  const router = useRouter();
  const { t } = useTranslation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isBrowsePage = usePathname().includes('browse');

  useClickOutside(dropdownRef, () => {
    setTimeout(() => {
      closeDropdown();
    }, 100);
  });

  return (
    <div
      ref={dropdownRef}
      className={`fixed bg-white z-50 py-2 ${isBrowsePage ? 'border' : ''} shadow-elevationMd rounded-sm tablet:rounded-lg w-[240px] right-5 top-[56px] tablet:top-[78px]`}
    >
      {!isBrowsePage && (
        <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100">
          <p
            className="text-label-sm text-strong"
            onClick={() => {
              router.push('/browse');
              closeDropdown();
            }}
          >
            {t('common:nav.browseAllSpaces')}
          </p>
        </div>
      )}

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100 ">
        <p className="text-label-sm text-strong">{t('common:nav.listYourSpace')}</p>
      </div>

      <div className="py-1.5">
        <Separator type="horizontal" />
      </div>

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100">
        <p
          className="text-label-sm text-strong"
          onClick={() => {
            setAuthModalOpen(AuthModalType.SIGN_IN);
            closeDropdown();
          }}
        >
          {t('authentication:login')}
        </p>
      </div>

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100">
        <p
          className="text-label-sm text-strong"
          onClick={() => {
            setAuthModalOpen(AuthModalType.SIGN_UP);
            closeDropdown();
          }}
        >
          {t('authentication:signUp')}
        </p>
      </div>
    </div>
  );
};
