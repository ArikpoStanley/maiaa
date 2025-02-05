import { useTranslation } from 'react-i18next';
import React, { useContext, useState } from 'react';
import { AuthenticationContext, AuthModalType } from '@/providers/AuthenticationProvider';
import { LanguageContext } from '@/providers/LanguageProvider';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { LoggedInDropdown } from '@/app/[locale]/(shared)/_components/LoggedInDropdown';
import { NotLoggedInDropdown } from '@/app/[locale]/(shared)/_components/NotLoggedInDropdown';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@ui/Button';
import { IconButton } from '@ui/IconButton';
import { Avatar } from '@ui/Avatar';
import { LanguageIcon } from '@/app/[locale]/(shared)/icons/LanguageIcon';
import { MessagesIcon } from '@/app/[locale]/(shared)/icons/MessagesIcon';
import { MenuIcon } from '@/app/[locale]/(shared)/icons/MenuIcon';

export const HeaderLight = () => {
  const { t } = useTranslation();
  const { setAuthModalOpen, isUserLoggedIn } = useContext(AuthenticationContext);
  const { setIsLanguageModalOpen } = useContext(LanguageContext);
  const router = useRouter();
  const isMobile = useIsMobile();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <>
      <header className="p-6 tablet:px-10">
        <div className="flex justify-between items-center">
          <Link href="/" className="mb-1">
            <Image src={`images/logo_light.svg`} width={98} height={18} alt={'maiaa logo'} />
          </Link>

          <div className="flex gap-2 items-center">
            <div className="hidden tablet:flex gap-2">
              <Button
                onClick={() => router.push('/browse')}
                className="hover:!bg-nebula active:!bg-nebula text-white"
                buttonType="link"
                label={t('common:nav.browseAllSpaces')}
              />
              <Button
                className="hover:!bg-nebula active:!bg-nebulat text-white"
                buttonType="link"
                label={t('common:nav.listYourSpace')}
              />
            </div>

            <IconButton
              className={`tablet:hover:!bg-nebula !bg-transparent active:!bg-nebula ${!isUserLoggedIn ? 'tablet:mr-6' : ''}`}
              buttonType="link"
              fill="white"
              size="regular"
              onClick={() => setIsLanguageModalOpen(true)}
              icon={<LanguageIcon />}
            />

            {isUserLoggedIn ? (
              <>
                <IconButton
                  className="tablet:hover:!bg-nebula !bg-transparent active:!bg-nebula"
                  icon={<MessagesIcon />}
                  fill="white"
                  size="regular"
                  buttonType="link"
                />
                <Avatar
                  onClick={() => setIsDropdownOpen(prev => !prev)}
                  src="icons/avatar.svg"
                  className={`cursor-pointer ${isUserLoggedIn ? 'ml-2.5 tablet:ml-6' : 'ml-2'}`}
                  size={isMobile ? 'xs' : 'md'}
                />
              </>
            ) : (
              <>
                <IconButton
                  onClick={() => {
                    setIsDropdownOpen(prev => !prev);
                  }}
                  className="tablet:hidden !bg-transparent active:!bg-nebula"
                  icon={<MenuIcon />}
                  fill="white"
                  size="regular"
                  buttonType="link"
                />
                <div className="hidden tablet:flex gap-4">
                  <Button
                    className="shadow-button"
                    withOpacity
                    label={t('authentication:login')}
                    onClick={() => setAuthModalOpen(AuthModalType.SIGN_IN)}
                  />
                  <Button
                    className="shadow-button"
                    withOpacity
                    label={t('authentication:signUp')}
                    onClick={() => setAuthModalOpen(AuthModalType.SIGN_UP)}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {isDropdownOpen &&
        (isUserLoggedIn ? (
          <LoggedInDropdown closeDropdown={() => setIsDropdownOpen(false)} />
        ) : (
          <NotLoggedInDropdown closeDropdown={() => setIsDropdownOpen(false)} />
        ))}
    </>
  );
};
