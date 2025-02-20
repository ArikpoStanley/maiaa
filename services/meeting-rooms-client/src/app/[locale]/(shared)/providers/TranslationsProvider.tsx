'use client';

import { createInstance } from 'i18next';
import initTranslations from '@/app/i18n';
import { I18nextProvider } from 'react-i18next';
import { ReactNode } from 'react';

interface IProps {
  children: ReactNode;
  locale: string;
  resources: any;
}

export const TranslationsProvider = ({ children, locale, resources }: IProps) => {
  const i18n = createInstance();

  initTranslations(locale, i18n, resources);

  return <I18nextProvider i18n={i18n}> {children}</I18nextProvider>;
};
