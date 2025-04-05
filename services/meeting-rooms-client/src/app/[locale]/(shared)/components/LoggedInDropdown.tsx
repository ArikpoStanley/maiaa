import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { useContext, useRef } from 'react';
import { AuthenticationContext } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { useTranslation } from 'react-i18next';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';
import { usePathname } from 'next/navigation';

interface IProps {
  closeDropdown: () => void;
}

export const LoggedInDropdown = ({ closeDropdown }: IProps) => {
  const { user, logout } = useContext(AuthenticationContext);
  const { t } = useTranslation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isBrowsePage = usePathname().includes('/browse');

  useClickOutside(dropdownRef, () => {
    setTimeout(() => {
      closeDropdown();
    }, 100);
  });

  return (
    <div
      ref={dropdownRef}
      className={`absolute bg-white z-50 py-2 ${isBrowsePage ? 'border desktop:right-[20px]' : 'desktop:right-[38px]'} shadow-elevationMd rounded-sm tablet:rounded-lg w-[240px] right-[20px] tablet:right-[30px] top-[56px] tablet:top-[78px]`}
    >
      <div className="py-3 px-4">
        <p className="text-placeholder text-label-sm font-semibold">
          {t('common:nav.hi')} {user?.firstName}
        </p>
      </div>

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100">
        <p className="text-label-sm text-strong">{t('common:nav.myBookings')}</p>
      </div>

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100 ">
        <p className="text-label-sm text-strong">{t('common:nav.savedSpaces')}</p>
      </div>

      <div className="py-1.5">
        <Separator type="horizontal" />
      </div>

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100">
        <p className="text-label-sm text-strong">{t('common:nav.myAccount')}</p>
      </div>

      <div className="py-3 px-4 cursor-pointer hover:bg-slate-50 active:bg-zinc-100">
        <p
          className="text-label-sm text-strong"
          onClick={() => {
            logout();
            closeDropdown();
          }}
        >
          {t('authentication:signOut')}
        </p>
      </div>
    </div>
  );
};
