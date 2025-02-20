import { SearchInputWithDebounceMobile } from '@/app/[locale]/(shared)/components/search/mobile/SearchInputWithDebounceMobile';
import { getWhereValue } from '@/app/[locale]/(shared)/components/search/utils/where';
import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { LocationInput } from '@/app/[locale]/(shared)/components/search/shared/LocationInput';

export const MobileWhere = () => {
  const { t } = useTranslation();
  const { searchLocationInput, location, availableCities, availableNeighborhoods } = useContext(SearchContext);

  return (
    <>
      <SearchInputWithDebounceMobile
        type="text"
        id="where-input"
        label={t('common:search.where')}
        placeholder={t('common:search.title')}
        value={getWhereValue(searchLocationInput, location)}
      />

      {searchLocationInput.length > 0 && (
        <div className="shadow-elevationMd rounded-sm border mt-2">
          <LocationInput cities={availableCities} neighbourhoods={availableNeighborhoods} />
        </div>
      )}
    </>
  );
};
