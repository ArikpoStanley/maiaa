import { ReactElement, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useIsMobile } from '../../(shared)/hooks/useIsMobile';

interface IProps {
  elements: ReactElement[];
  gap?: string;
  showAllText?: string;
  showLessText?: string;
  numOfElementsToShow?: number;
}

const DEFAULT_NUMBER_OF_ELEMENTS_TO_SHOW = 4;

export const ShowMore = ({
  elements,
  gap = 'mb-8',
  showAllText = 'browse:filters.showAll',
  showLessText = 'browse:filters.showLess',
  numOfElementsToShow = DEFAULT_NUMBER_OF_ELEMENTS_TO_SHOW
}: IProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const handleShowLessClick = () => {
    setIsExpanded(false);
    if (isMobile) {
      containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const elementsToShow = isExpanded ? elements : elements.slice(0, numOfElementsToShow);

  return (
    <div className="relative">
      <div className="-mt-[160px] absolute" ref={containerRef} />
      <div>
        {elementsToShow.map((element, index) => (
          <div key={index} className={index !== elementsToShow.length - 1 ? gap : ''}>
            {element}
          </div>
        ))}
        {elements.length > numOfElementsToShow && (
          <p
            onClick={() => (isExpanded ? handleShowLessClick() : setIsExpanded(true))}
            className="mt-6 tablet:mt-8 cursor-pointer text-body-md text-link hover:text-midnight-400"
          >
            {isExpanded ? t(showLessText) : t(showAllText)}
          </p>
        )}
      </div>
    </div>
  );
};
