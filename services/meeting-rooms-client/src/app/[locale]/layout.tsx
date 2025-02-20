import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import React from 'react';
import { Providers } from '@/app/[locale]/(shared)/providers/Providers';
import initTranslations from '@/app/i18n';
import { AppModals } from '@/app/[locale]/(homepage)/_components/AppModals';
import { AuthTracker } from '@/app/[locale]/(homepage)/_components/AuthTracker';

const font = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800', '900'] });

export const metadata: Metadata = {
  title: 'Meeting rooms client',
  description: 'Meeting rooms client webapp'
};

export default async function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
    params: { locale: string };
  }>
) {
  const params = await props.params;

  const { locale } = params;

  const { children } = props;

  const { resources } = await initTranslations(locale);
  return (
    <html lang="en">
      <body className={font.className}>
        <Providers locale={locale} resources={resources}>
          <>
            {children}
            <AppModals />
            <AuthTracker />
          </>
        </Providers>
      </body>
    </html>
  );
}
