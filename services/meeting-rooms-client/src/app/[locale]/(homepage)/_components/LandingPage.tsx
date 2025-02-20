'use client';

import { DesktopSearch } from '@/app/[locale]/(shared)/components/search/desktop/DesktopSearch';
import { MobileSearch } from '@/app/[locale]/(shared)/components/search/mobile/MobileSearch';
import { useTranslation } from 'react-i18next';
import { HeaderLight } from '@/app/[locale]/(shared)/components/LightHeader';

export const LandingPage = () => {
  const { t } = useTranslation();

  return (
    <div className="h-lvh bg-landingMobile tablet:bg-landing bg-center bg-cover">
      <HeaderLight />

      {/*Mobile*/}
      <div className="tablet:hidden px-6 fixed bottom-16">
        <p className="text-display-md text-white mb-2">{t('common:landing.title')}</p>
        <p className="text-body-md text-disabled mb-6">{t('common:landing.description')}</p>
        <MobileSearch />
      </div>

      {/*Desktop*/}
      <div className="hidden tablet:flex flex-col max-w-screen-wide mx-auto">
        <div className="tablet:flex w-full justify-center mt-[15%] flex mx-auto">
          <DesktopSearch />
        </div>
        <div className="fixed w-[640px] bottom-[136px] left-16">
          <p className="text-display-md text-white mb-2">{t('common:landing.title')}</p>
          <p className="text-body-md text-disabled mb-6">{t('common:landing.description')}</p>
        </div>
      </div>
    </div>
  );
};
