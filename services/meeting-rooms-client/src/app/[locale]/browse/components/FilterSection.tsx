import { Checkbox } from '@/app/[locale]/(shared)/components/Checkbox';
import { useTranslation } from 'react-i18next';
import { useContext, useState } from 'react';
import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';
import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { InfoIcon } from '@/app/[locale]/(shared)/icons/InfoIcon';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';

interface IProps {
  section: FilterSectionType;
  updateSelection: (name: string, isSelected: boolean) => void;
}

const MAX_VISIBLE_ELEMENTS = 6;

export const FilterSection = ({ section, updateSelection }: IProps) => {
  const { t } = useTranslation();
  const { setIsCancellationPolicyModalOpen } = useContext(FiltersContext);
  const isMobile = useIsMobile();
  const [isExpanded, setIsExpanded] = useState(false);
  const isCancellationPolicy = section.name === FilterSectionEnum.CancellationPolicies;

  const renderTooltip = () => {
    if (isCancellationPolicy) {
      return (
        <IconButton
          buttonType="link"
          onClick={() => setIsCancellationPolicyModalOpen(true)}
          icon={<InfoIcon />}
          size="xs"
        />
      );
    }
  };

  const elementsToShow = isExpanded ? section.elements : section.elements.slice(0, MAX_VISIBLE_ELEMENTS);

  const displayShowAll =
    elementsToShow.length === MAX_VISIBLE_ELEMENTS && section.elements.length > MAX_VISIBLE_ELEMENTS && !isExpanded;

  const displayShowLess = elementsToShow.length > MAX_VISIBLE_ELEMENTS && isExpanded;

  const renderElements = (elements: FilterElementType[]) => {
    return elements.map(element => (
      <div className="tablet:mb-2" key={element.name}>
        <Checkbox
          label={t(element.translation)}
          id={element.name}
          checked={element.isSelected}
          onChange={e => updateSelection(element.name, e.target.checked)}
        />
      </div>
    ));
  };

  const firstColumnOfElements = elementsToShow.slice(0, Math.ceil(elementsToShow.length / 2));
  const secondColumnOfElements = elementsToShow.slice(Math.ceil(elementsToShow.length / 2));

  return (
    <>
      <div className="px-6 tablet:px-8 pb-6">
        <p className="tablet:mt-6 mb-4 text-label-md font-medium text-strong flex items-center gap-2">
          {t(section.translation)} {renderTooltip()}
        </p>
        <div className="hidden tablet:grid tablet:grid-cols-2">
          <div>{renderElements(firstColumnOfElements)}</div>
          <div>{renderElements(secondColumnOfElements)}</div>
        </div>
        <div className="grid grid-cols-1 gap-2 tablet:hidden">{renderElements(elementsToShow)}</div>
        {displayShowAll && (
          <p
            onClick={() => setIsExpanded(true)}
            className="mt-2 w-fit cursor-pointer text-body-md tablet:text-label-sm text-link hover:text-midnight-400"
          >
            {t('browse:filters.showAll')}
          </p>
        )}
        {displayShowLess && (
          <p
            onClick={() => setIsExpanded(false)}
            className="mt-2 w-fit cursor-pointer text-body-md tablet:text-label-sm text-link hover:text-midnight-400"
          >
            {t('browse:filters.showLess')}
          </p>
        )}
      </div>
      {!isCancellationPolicy && !isMobile && <Separator type="horizontal" />}
    </>
  );
};
