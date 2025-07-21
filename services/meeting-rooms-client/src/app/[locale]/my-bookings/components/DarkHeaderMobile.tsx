'use client'
import React from 'react';
import Link from 'next/link';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { SearchIcon } from '@/app/[locale]/(shared)/icons/SearchIcon';
import { LanguageIcon } from '@/app/[locale]/(shared)/icons/LanguageIcon';
import { MessagesIcon } from '@/app/[locale]/(shared)/icons/MessagesIcon';
import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';

export const DarkHeaderMobile = () => {
  return (
    <header className="w-full bg-white px-4 py-3 flex items-center justify-between shadow-sm">
      {/* Logo */}
      <Link href="/" className="flex-shrink-0">
        <img src="/images/logo_dark.svg" alt="maiaa logo" width={80} height={18} />
      </Link>
      {/* Icons */}
      <div className="flex items-center gap-4">
        <IconButton icon={<SearchIcon />} buttonType="link" size="regular" />
        <IconButton icon={<LanguageIcon />} buttonType="link" size="regular" />
        <div className="relative flex items-center">
          <IconButton icon={<MessagesIcon />} buttonType="link" size="regular" />
          <span className="absolute top-2 right-2.5 md:top-2 md:right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </div>
        <Avatar src="/icons/avatar.svg" size="sm" />
      </div>
    </header>
  );
}; 