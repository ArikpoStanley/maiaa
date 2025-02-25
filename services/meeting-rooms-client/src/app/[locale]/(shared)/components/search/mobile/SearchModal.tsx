'use client';

import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useRouter, useSearchParams } from 'next/navigation';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { DialogContent } from 'next/dist/client/components/react-dev-overlay/internal/components/Dialog';
import { MobileWhere } from '@/app/[locale]/(shared)/components/search/mobile/MobileWhere';
import { MobileWhen } from '@/app/[locale]/(shared)/components/search/mobile/MobileWhen';
import { MobileHowMany } from '@/app/[locale]/(shared)/components/search/mobile/MobileHowMany';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';
import { getSearchParamsFromQuery } from '@/app/[locale]/(shared)/utils/get-search-params-from-query';
import { makeSearchQueryWithFilters } from '@/app/[locale]/(shared)/utils/make-search-query-with-filters';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';

export const SearchModal = () => {
  const { isSearchModalOpen, location, date, numberOfGuests, setIsSearchModalOpen } = useContext(SearchContext);
  const ref = React.useRef<HTMLButtonElement>(null);

  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedCurrency } = useContext(LanguageContext);

  const closeModal = () => {
    setIsSearchModalOpen(false);
  };

  const onSearch = () => {
    if (!location?.city || !location.country) {
      return;
    }
    setIsSearchModalOpen(false);
    const currentSearchParams = getSearchParamsFromQuery(searchParams, selectedCurrency);
    if (!currentSearchParams) return;
    const query = makeSearchQueryWithFilters({
      ...currentSearchParams,
      city: location.city,
      country: location.country,
      neighbourhood: location?.neighborhood,
      date: date?.toLocaleDateString(),
      numberOfGuests: numberOfGuests > 0 ? numberOfGuests.toString() : undefined
    });

    router.push(`browse/?${query}`);
  };

  return (
    <Dialog open={isSearchModalOpen} onClose={closeModal} className="relative z-10 animate-fade-in">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-900 bg-opacity-50" />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center text-center sm:items-center">
          <DialogPanel
            transition
            className="w-full relative transform overflow-y-scroll h-lvh bg-white text-left transition-all"
          >
            <div className={`p-6 flex items-center`}>
              <p className="text-body-xl text-strong font-semibold">{t('common:search.findYourSpace')}</p>
              <IconButton
                className="ml-auto"
                onClick={closeModal}
                icon={<CloseIcon />}
                size="regular"
                buttonType="link"
              />
            </div>

            <DialogContent className="px-4">
              <MobileWhere />
              <MobileWhen />
              <MobileHowMany />
              <Button
                ref={ref}
                onClick={onSearch}
                disabled={!location?.country || !location.city}
                className={'mt-4'}
                fluid
                label={t('common:search.search')}
              />
            </DialogContent>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
