'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@ui/Button';
import React, { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@ui/IconButton';
import { AuthenticationContext, AuthModalType } from '@/providers/AuthenticationProvider';
import { Avatar } from '@ui/Avatar';
import { LanguageContext } from '@/providers/LanguageProvider';
import classNames from 'classnames';
import { LoggedInDropdown } from '@/app/[locale]/(shared)/_components/LoggedInDropdown';
import { NotLoggedInDropdown } from '@/app/[locale]/(shared)/_components/NotLoggedInDropdown';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { SearchContext } from '@/providers/SearchProvider';
import { DesktopSearch } from '@/components/search/desktop/DesktopSearch';
import { SearchIcon } from '@/app/[locale]/(shared)/icons/SearchIcon';
import { MessagesIcon } from '@/app/[locale]/(shared)/icons/MessagesIcon';
import { MenuIcon } from '@/app/[locale]/(shared)/icons/MenuIcon';
import { LanguageIcon } from '@/app/[locale]/(shared)/icons/LanguageIcon';

export const HeaderDark = () => {
  const { t } = useTranslation();
  const { setAuthModalOpen, isUserLoggedIn, authModalOpen } = useContext(AuthenticationContext);
  const { setIsLanguageModalOpen, isLanguageModalOpen } = useContext(LanguageContext);
  const { setIsSearchModalOpen } = useContext(SearchContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isMobile = useIsMobile();

  const isModalOpen = authModalOpen !== AuthModalType.NONE || isLanguageModalOpen;

  return (
    <>
      <header className="p-6 tablet:pb-10 tablet:pr-2 desktop:px-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="mr-10 mb-1">
              <Image src={`images/logo_dark.svg`} width={98} height={18} alt={'maiaa logo'} />
            </Link>

            <DesktopSearch />
          </div>

          <div className="flex gap-2 items-center">
            <div className="hidden desktop:flex gap-2">
              <Button
                buttonType="link"
                className="text-strong border border-transparent hover:border-nebula-100"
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
              className={`${!isUserLoggedIn ? 'desktop:mr-6' : ''} tablet:border tablet:border-transparent tablet:hover:border-nebula-100`}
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
                  src="icons/avatar.svg"
                  className={`cursor-pointer ${isUserLoggedIn ? 'ml-2.5 desktop:ml-0' : 'ml-2'}`}
                  size={isMobile ? 'xs' : 'md'}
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
                <div className="hidden desktop:flex gap-2 items-center">
                  <Button
                    className={classNames('shadow-button', {
                      '!bg-transparent !border-transparent': isModalOpen
                    })}
                    buttonType="secondary"
                    label={t('authentication:login')}
                    onClick={() => setAuthModalOpen(AuthModalType.SIGN_IN)}
                  />
                  <Button
                    className={classNames('shadow-button', {
                      '!bg-transparent !border-transparent': isModalOpen
                    })}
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
