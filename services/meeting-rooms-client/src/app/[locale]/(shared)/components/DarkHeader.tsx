'use client';

import Link from 'next/link';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import React, { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { AuthenticationContext, AuthModalType } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';
import { LoggedInDropdown } from '@/app/[locale]/(shared)/components/LoggedInDropdown';
import { NotLoggedInDropdown } from '@/app/[locale]/(shared)/components/NotLoggedInDropdown';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { DesktopSearch } from '@/app/[locale]/(shared)/components/search/desktop/DesktopSearch';
import { SearchIcon } from '@/app/[locale]/(shared)/icons/SearchIcon';
import { MessagesIcon } from '@/app/[locale]/(shared)/icons/MessagesIcon';
import { MenuIcon } from '@/app/[locale]/(shared)/icons/MenuIcon';
import { LanguageIcon } from '@/app/[locale]/(shared)/icons/LanguageIcon';

interface IProps {
  additionalClassesOuter?: string;
  additionalClassesInner?: string;
}

export const HeaderDark = ({ additionalClassesOuter, additionalClassesInner }: IProps) => {
  const { t } = useTranslation();
  const { setAuthModalOpen, isUserLoggedIn, authModalOpen } = useContext(AuthenticationContext);
  const { setIsLanguageModalOpen, isLanguageModalOpen } = useContext(LanguageContext);
  const { setIsSearchModalOpen } = useContext(SearchContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const isModalOpen = authModalOpen !== AuthModalType.NONE || isLanguageModalOpen;

  return (
    <>
      <header className={`p-5 bg-white tablet:py-4 tablet:px-8 desktop:pl-10 desktop:pr-6 ${additionalClassesOuter}`}>
        <div className={`flex justify-between items-center  ${additionalClassesInner}`}>
          <div className="flex items-center">
            <Link href="/" className="mr-10 mb-1.5 focus-visible:outline-nebula-400">
              <img src={`/images/logo_dark.svg`} width={98} height={18} alt={'maiaa logo'} />
            </Link>

            <DesktopSearch />
          </div>

          <div className="flex gap-2 items-center">
            <div className="hidden desktop:flex gap-2">
              <Button
                buttonType="link"
                className="text-strong border border-transparent hover:border-nebula-100 active:border-nebula-100"
                label={t('common:nav.listYourSpace')}
              />
            </div>

            <IconButton
              onClick={() => setIsSearchModalOpen(true)}
              buttonType="link"
              className="tablet:hidden"
              size="regular"
              icon={<SearchIcon />}
            />

            <IconButton
              onClick={() => setIsLanguageModalOpen(true)}
              className={`${!isUserLoggedIn ? 'desktop:mr-6' : ''} tablet:border tablet:border-transparent tablet:hover:border-nebula-100 tablet:active:border-nebula-100`}
              buttonType="link"
              size="regular"
              icon={<LanguageIcon />}
            />

            {isUserLoggedIn ? (
              <>
                <IconButton
                  className="desktop:mr-6 tablet:border tablet:border-transparent tablet:hover:border-nebula-100"
                  icon={<MessagesIcon />}
                  size="regular"
                  buttonType="link"
                />
                <Avatar
                  onClick={() => setIsDropdownOpen(prev => !prev)}
                  src="/icons/avatar.svg"
                  className={`cursor-pointer ${isUserLoggedIn ? 'ml-2.5 desktop:ml-0' : 'ml-2'}`}
                  size="md"
                />
              </>
            ) : (
              <>
                <IconButton
                  onClick={() => {
                    setIsDropdownOpen(prev => !prev);
                  }}
                  className="desktop:hidden"
                  icon={<MenuIcon />}
                  size="regular"
                  buttonType="link"
                />
                <div className="hidden desktop:flex gap-4 items-center">
                  <Button
                    className={`${isModalOpen ? '!bg-transparent !border-transparent' : ''}`}
                    buttonType="secondary"
                    label={t('authentication:login')}
                    onClick={() => setAuthModalOpen(AuthModalType.SIGN_IN)}
                  />
                  <Button
                    className={`${isModalOpen ? '!bg-transparent !border-transparent' : ''}`}
                    buttonType="secondary"
                    label={t('authentication:signUp')}
                    onClick={() => setAuthModalOpen(AuthModalType.SIGN_UP)}
                  />{' '}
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
