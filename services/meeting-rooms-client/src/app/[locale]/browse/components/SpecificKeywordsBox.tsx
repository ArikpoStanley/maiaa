import React, { useContext } from 'react';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import { useTranslation } from 'react-i18next';
import { matchHighlihter } from '@/app/[locale]/(shared)/components/search/utils/match-higlihter';
import { RegularInput } from '@/app/[locale]/(shared)/components/RegularInput';
import { useClickOutside } from '@/app/[locale]/(shared)/hooks/useClickOutside';

interface IProps {
  onSelectOption: (name: string) => void;
}

export const SpecificKeywordsBox = ({ onSelectOption }: IProps) => {
  const { tempFilterSections: filterSections, setFilterKeyword, filterKeyword } = useContext(FiltersContext);
  const { t } = useTranslation();
  const divRef = React.useRef<HTMLDivElement>(null);

  const filterOptionsThatMatchCriteria = filterSections
    .flatMap(section => section.elements.filter(element => !element.isSelected))
    .filter(element => t(element.translation).toLowerCase().includes(filterKeyword.toLowerCase()));

  const haveResults = filterOptionsThatMatchCriteria.length > 0;

  useClickOutside(divRef, () => {
    setFilterKeyword('');
  });

  return (
    <div className="p-6 tablet:px-8">
      <div ref={divRef}>
        <div className={`${filterKeyword.length > 0 ? 'pb-2' : ''}`}>
          <RegularInput
            value={filterKeyword}
            onChange={event => setFilterKeyword(event.target.value)}
            label={t('browse:filters.filterByKeyword')}
            placeholder={t('browse:filters.filterByKeywordPlaceholder')}
          />
        </div>

        {filterKeyword.length > 0 && (
          <div className="max-h-[320px] tablet:max-h-[288px] overflow-y-auto z-50 rounded-sm shadow-elevationMd border bg-white text-left animate-fade-in focus:ring-0 focus:outline-1 focus:outline-nebula-400 focus-visible:outline-nebula-400">
            {haveResults ? (
              filterOptionsThatMatchCriteria.map(option => (
                <p
                  onClick={() => onSelectOption(option.name)}
                  key={option.name}
                  className="cursor-pointer text-strong px-4 text-body-md tablet:text-body-sm py-2 hover:bg-slate-100"
                >
                  {matchHighlihter(filterKeyword, t(option.translation))}
                </p>
              ))
            ) : (
              <p className="p-3.5 text-body-md text-strong tablet:text-body-sm">{t('browse:filters.noResults')}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
