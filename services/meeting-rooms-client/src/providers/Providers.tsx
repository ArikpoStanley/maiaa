'use client';

import { SearchProvider } from '@/providers/SearchProvider';
import { ReactElement } from 'react';
import { TranslationsProvider } from '@/providers/TranslationsProvider';
import { AuthenticationProvider } from '@/providers/AuthenticationProvider';
import { LanguageProvider } from '@/providers/LanguageProvider';
import { FiltersProvider } from '@/providers/FiltersProvider';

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
            <SearchProvider>{children}</SearchProvider>
          </FiltersProvider>
        </LanguageProvider>
      </AuthenticationProvider>
    </TranslationsProvider>
  );
};
