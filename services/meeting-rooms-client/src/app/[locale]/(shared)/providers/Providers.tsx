'use client';

import { SearchProvider } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { ReactElement } from 'react';
import { TranslationsProvider } from '@/app/[locale]/(shared)/providers/TranslationsProvider';
import { AuthenticationProvider } from '@/app/[locale]/(shared)/providers/AuthenticationProvider';
import { LanguageProvider } from '@/app/[locale]/(shared)/providers/LanguageProvider';
import { FiltersProvider } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import { BookingProvider } from '@/app/[locale]/(shared)/providers/BookingProvider';
import { BrowsePageProvider } from './BrowsePageProvider';

interface IProps {
  children: ReactElement;
  locale: string;
  resources: any;
}

export const Providers = ({ children, locale, resources }: IProps) => {
  return (
    <TranslationsProvider locale={locale} resources={resources}>
      <AuthenticationProvider>
        <LanguageProvider>
          <FiltersProvider>
            <BookingProvider>
              <BrowsePageProvider>
                <SearchProvider>{children}</SearchProvider>
              </BrowsePageProvider>
            </BookingProvider>
          </FiltersProvider>
        </LanguageProvider>
      </AuthenticationProvider>
    </TranslationsProvider>
  );
};
