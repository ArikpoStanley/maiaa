import { useTranslation } from 'react-i18next';
import React, { useContext, useState } from 'react';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';
import { useRouter } from 'next/navigation';
import { LoggedInDropdown } from '@/app/[locale]/(shared)/components/LoggedInDropdown';
import { NotLoggedInDropdown } from '@/app/[locale]/(shared)/components/NotLoggedInDropdown';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import { LanguageIcon } from '@/app/[locale]/(shared)/icons/LanguageIcon';
import { MessagesIcon } from '@/app/[locale]/(shared)/icons/MessagesIcon';
import { MenuIcon } from '@/app/[locale]/(shared)/icons/MenuIcon';

export const HeaderLight = () => {
  const { t } = useTranslation();
  const { setAuthModalOpen, isUserLoggedIn } = useContext(AuthenticationContext);
  const { setIsLanguageModalOpen } = useContext(LanguageContext);
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <>
      <header className={`p-6 ${isUserLoggedIn ? '' : 'pr-4'} tablet:py-5 tablet:px-8 desktop:px-10`}>
        <div className="flex justify-between items-center">
          <Link href="/" className="mb-1.5">
            <Image src={`images/logo_light.svg`} width={98} height={18} alt={'maiaa logo'} />
          </Link>

          <div className="flex gap-2 items-center">
            <div className="hidden tablet:flex gap-2">
              <Button
                onClick={() => router.push('/browse')}
                className="bg-transparent"
                buttonType="tertiary"
                label={t('common:nav.browseAllSpaces')}
              />
              <Button buttonType="tertiary" className="bg-transparent" label={t('common:nav.listYourSpace')} />
            </div>

            <IconButton
              className={` ${!isUserLoggedIn ? 'tablet:mr-6' : ''}`}
              buttonType="homepage"
              fill="white"
              size="regular"
              onClick={() => setIsLanguageModalOpen(true)}
              icon={<LanguageIcon />}
            />

            {isUserLoggedIn ? (
              <>
                <IconButton icon={<MessagesIcon />} fill="white" size="regular" buttonType="homepage" />
                <Avatar
                  onClick={() => setIsDropdownOpen(prev => !prev)}
                  src="icons/avatar.svg"
                  className={`cursor-pointer ${isUserLoggedIn ? 'ml-2.5 tablet:ml-6' : 'ml-2'}`}
                  size="md"
                />
              </>
            ) : (
              <>
                <IconButton
                  onClick={() => {
                    setIsDropdownOpen(prev => !prev);
                  }}
                  className="tablet:hidden"
                  icon={<MenuIcon />}
                  fill="white"
                  size="regular"
                  buttonType="homepage"
                />
                <div className="hidden tablet:flex gap-4">
                  <Button
                    buttonType="tertiary"
                    label={t('authentication:login')}
                    onClick={() => setAuthModalOpen(AuthModalType.SIGN_IN)}
                  />
                  <Button
                    buttonType="tertiary"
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
