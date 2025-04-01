import { ReactElement, useState, useRef, useEffect } from 'react';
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
  const showMoreButtonRef = useRef<HTMLParagraphElement>(null);
  const isMobile = useIsMobile();
  const [buttonPosition, setButtonPosition] = useState<number | null>(null);

  const handleShowMoreClick = () => {
    if (isMobile && showMoreButtonRef.current) {
      setButtonPosition(showMoreButtonRef.current.getBoundingClientRect().top);
    }
    setIsExpanded(true);
  };

  const handleShowLessClick = () => {
    setIsExpanded(false);
  };

  useEffect(() => {
    if (isMobile && !isExpanded && buttonPosition !== null && showMoreButtonRef.current) {
      const newButtonPosition = showMoreButtonRef.current.getBoundingClientRect().top;
      const scrollAdjustment = newButtonPosition - buttonPosition;

      if (Math.abs(scrollAdjustment) > 5) {
        window.scrollBy({
          top: scrollAdjustment,
          behavior: 'smooth'
        });
      }

      setButtonPosition(null);
    }
  }, [isExpanded, buttonPosition, isMobile]);

  const elementsToShow = isExpanded ? elements : elements.slice(0, numOfElementsToShow);

  return (
    <div className="relative">
      <div>
        {elementsToShow.map((element, index) => (
          <div key={index} className={index !== elementsToShow.length - 1 ? gap : ''}>
            {element}
          </div>
        ))}
        {elements.length > numOfElementsToShow && (
          <p
            ref={showMoreButtonRef}
            onClick={() => (isExpanded ? handleShowLessClick() : handleShowMoreClick())}
            className="mt-6 tablet:mt-8 cursor-pointer text-body-md text-link hover:text-midnight-400"
          >
            {isExpanded ? t(showLessText) : t(showAllText)}
          </p>
        )}
      </div>
    </div>
  );
};
