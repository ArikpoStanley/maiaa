'use client';

import { ReactElement, useContext } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { INeighbourhood } from '@/app/[locale]/(shared)/types/neighbourhood.type';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { useTranslation } from 'react-i18next';
import { matchHighlihter } from '@/app/[locale]/(shared)/components/search/utils/match-higlihter';
import { LocationType } from '@/data/schemas/location';

interface IProps {
  cities: string[];
  neighbourhoods: INeighbourhood[];
}

export const LocationInput = ({ cities = [], neighbourhoods = [] }: IProps) => {
  const { setLocation, setActiveColumn, setSearchLocationInput, location, searchLocationInput } =
    useContext(SearchContext);
  const { t } = useTranslation();

  const headlineStyles = 'py-2 px-4 text-placeholder font-semibold text-label-sm';
  const resultsStyles = 'cursor-pointer px-4 text-body-md tablet:text-body-sm py-2';

  const onChooseLocation = (location: LocationType) => {
    setLocation(location);
    setSearchLocationInput('');
    setActiveColumn(SearchColumnsEnum.None);
  };

  const highlightMatches = (text: string): ReactElement => {
    const matcher = searchLocationInput ? searchLocationInput : location ? location.city : '';
    return matchHighlihter(matcher, text);
  };

  const renderCities = (): ReactElement => {
    return (
      <>
        {cities.map(city => (
          <div key={city} className="hover:bg-slate-100">
            <p className={resultsStyles} onClick={() => onChooseLocation({ city, country: 'Denmark' })}>
              {highlightMatches(city)}
            </p>
          </div>
        ))}
      </>
    );
  };

  const renderNeighbourhoods = (): ReactElement => {
    return (
      <>
        {neighbourhoods.map(neighborhood => (
          <div key={neighborhood.name} className="hover:bg-slate-100">
            <p
              className={resultsStyles}
              onClick={() =>
                onChooseLocation({ city: neighborhood.city, neighborhood: neighborhood.name, country: 'Denmark' })
              }
            >
              {highlightMatches(`${neighborhood.name}, ${neighborhood.city}`)}
            </p>
          </div>
        ))}
      </>
    );
  };

  const renderNoCitiesResults = (): ReactElement => {
    return <p>{t('common:search.noCitiesFound')}</p>;
  };

  const renderNoNeighbourhoodsResults = (): ReactElement => {
    return <p>{t('common:search.noNeighborhoodsFound')}</p>;
  };

  return (
    <div className="z-50 sticky rounded-xl shadow-search bg-white text-left h-fit py-4 animate-fade-in overflow-hidden">
      <p className={headlineStyles}>{t('common:search.cities')}</p>
      {cities.length ? renderCities() : renderNoCitiesResults()}
      <p className={headlineStyles}>{t('common:search.neighborhoods')}</p>
      {neighbourhoods.length ? renderNeighbourhoods() : renderNoNeighbourhoodsResults()}
    </div>
  );
};
