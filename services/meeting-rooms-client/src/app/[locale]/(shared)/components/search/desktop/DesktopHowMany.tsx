import React, { useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { useTranslation } from 'react-i18next';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { GuestsInput } from '@/app/[locale]/(shared)/components/search/shared/GuestsInput';
import { SearchButton } from '@/app/[locale]/(shared)/components/SearchButton';
import { usePathname } from 'next/navigation';

export const DesktopHowMany = () => {
  const { numberOfGuests, activeColumn, setActiveColumn } = useContext(SearchContext);
  const { t } = useTranslation();
  const isBrowsePage = usePathname().includes('browse');

  const howManyButtonLabel = (): string => {
    return numberOfGuests === 0
      ? t('common:search.addGuests')
      : `${numberOfGuests} ${numberOfGuests > 1 ? t('common:search.guests') : t('common:search.guest')}`;
  };

  const onHowManyButtonClick = () => {
    setActiveColumn(activeColumn === SearchColumnsEnum.HowMany ? SearchColumnsEnum.None : SearchColumnsEnum.HowMany);
  };

  return (
    <div className="relative animate fade-in">
      <SearchButton
        className={`${isBrowsePage ? '!py-1.5' : ''} w-[114px]`}
        label={howManyButtonLabel()}
        onClick={onHowManyButtonClick}
      />

      {activeColumn === SearchColumnsEnum.HowMany   && (
        <div className={`absolute ${isBrowsePage ? 'top-[52px]' : 'top-[62px]'} left-[-40px]`}>
          <GuestsInput />
        </div>
      )}
    </div>
  );
};
