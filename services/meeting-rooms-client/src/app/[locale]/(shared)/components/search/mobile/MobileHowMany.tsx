import { GuestsInput } from '@/app/[locale]/(shared)/components/search/shared/GuestsInput';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';

export const MobileHowMany = () => {
  const { t } = useTranslation();
  const { numberOfGuests } = useContext(SearchContext);

  const guestsSuffix =
    numberOfGuests === 0
      ? t('common:search.addGuests')
      : `${numberOfGuests}  ${numberOfGuests > 1 ? t('common:search.guests') : t('common:search.guest')}`;

  return (
    <div className="relative rounded-sm border border-nebula-100 shadow-sm px-4 py-3 my-2">
      <p className="label-sm font-medium text-strong">{t('common:search.guestsTitle')}</p>
      <p className={`body-md  ${numberOfGuests ? 'text-strong' : 'text-placeholder'}`}>{guestsSuffix}</p>
      <div className="absolute top-2 right-0">
        <GuestsInput />
      </div>
    </div>
  );
};
