'use client';

import { ReactElement, useContext, useEffect, useState } from 'react';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { useTranslation } from 'react-i18next';
import { matchHighlihter } from '@/app/[locale]/(shared)/components/search/utils/match-higlihter';
import { LocationType } from '@/data/schemas/location';

interface IProps {
  cities: LocationType[];
  neighbourhoods: LocationType[];
  className?: string;
}

export const LocationInput = ({ cities = [], neighbourhoods = [], className }: IProps) => {
  const { setLocation, setActiveColumn, setSearchLocationInput, location, searchLocationInput } =
    useContext(SearchContext);
  const [activeIndex, setActiveIndex] = useState(-1);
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
    return matchHighlihter(matcher ?? '', text);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const totalLength = cities.length + neighbourhoods.length;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex(prev => {
          if (prev === totalLength - 1) {
            return -1;
          }
          return prev + 1;
        });
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex(prev => {
          if (prev === -1) {
            return totalLength - 1;
          }
          return prev - 1;
        });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const location =
          activeIndex < cities.length ? cities[activeIndex] : neighbourhoods[activeIndex - cities.length];

        if (location) {
          onChooseLocation(location);
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, cities, neighbourhoods]);

  const renderCities = (): ReactElement => {
    return (
      <>
        {cities.map((city, index) => (
          <div key={city.city} className={`hover:bg-slate-100 ${activeIndex === index ? 'bg-slate-100' : ''}`}>
            <p className={resultsStyles} onClick={() => onChooseLocation({ city: city.city, country: city.country })}>
              {highlightMatches(city.city || '')}
            </p>
          </div>
        ))}
      </>
    );
  };

  const renderNeighbourhoods = (): ReactElement => {
    return (
      <>
        {neighbourhoods.map((neighborhood, index) => (
          <div
            key={neighborhood.neighborhood}
            className={`hover:bg-slate-100 ${activeIndex === index + cities.length ? 'bg-slate-100' : ''}`}
          >
            <p
              className={resultsStyles}
              onClick={() =>
                onChooseLocation({
                  city: neighborhood.city,
                  neighborhood: neighborhood.neighborhood,
                  country: neighborhood.country
                })
              }
            >
              {highlightMatches(`${neighborhood.neighborhood}, ${neighborhood.city}`)}
            </p>
          </div>
        ))}
      </>
    );
  };

  const renderNoCitiesResults = (): ReactElement => {
    return <p className="px-4 text-strong text-body-md tablet:text-body-sm py-2">{t('common:search.noCitiesFound')}</p>;
  };

  const renderNoNeighbourhoodsResults = (): ReactElement => {
    return (
      <p className="px-4 text-strong text-body-md tablet:text-body-sm py-2">
        {t('common:search.noNeighborhoodsFound')}
      </p>
    );
  };

  return (
    <div
      className={`z-50 w-[318px] sticky rounded-xl bg-white text-left h-fit py-4 animate-fade-in overflow-hidden ${className}`}
    >
      <p className={headlineStyles}>{t('common:search.cities')}</p>
      {cities.length ? renderCities() : renderNoCitiesResults()}
      <p className={headlineStyles}>{t('common:search.neighborhoods')}</p>
      {neighbourhoods.length ? renderNeighbourhoods() : renderNoNeighbourhoodsResults()}
    </div>
  );
};
