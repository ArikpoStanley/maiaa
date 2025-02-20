import { OutlinedInput } from '@/app/[locale]/(shared)/components/OutlinedInput';
import { getWhereValue } from '@/app/[locale]/(shared)/components/search/utils/where';
import { LocationInput } from '@/app/[locale]/(shared)/components/search/shared/LocationInput';
import { LOCATION_RESULTS } from '@/_mocks/location_results_mock';
import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';

export const MobileWhere = () => {
  const { t } = useTranslation();
  const { searchLocationInput, location, setLocation, setSearchLocationInput } = useContext(SearchContext);

  const onInputChange = (value: string) => {
    setSearchLocationInput(value);
    if (!value) {
      setLocation(undefined);
    }
  };

  return (
    <>
      <OutlinedInput
        type="text"
        id="where-input"
        label={t('common:search.where')}
        placeholder={t('common:search.title')}
        value={getWhereValue(searchLocationInput, location)}
        onChange={event => onInputChange(event.target.value)}
      />

      {searchLocationInput.length > 0 && (
        <div className="shadow-elevationMd rounded-sm border mt-2">
          <LocationInput cities={LOCATION_RESULTS.cities} neighbourhoods={LOCATION_RESULTS.neighborhoods} />
        </div>
      )}
    </>
  );
};
