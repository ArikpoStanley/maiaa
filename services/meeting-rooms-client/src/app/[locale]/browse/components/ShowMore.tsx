import { ReactElement, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface IProps {
  elements: ReactElement[];
  gap?: string;
  showAllText?: string;
  showLessText?: string;
}

const DEFAULT_NUMBER_OF_ELEMENTS_TO_SHOW = 4;

export const ShowMore = ({
  elements,
  gap = 'mb-8',
  showAllText = 'browse:filters.showAll',
  showLessText = 'browse:filters.showLess'
}: IProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useTranslation();

  const elementsToShow = isExpanded ? elements : elements.slice(0, DEFAULT_NUMBER_OF_ELEMENTS_TO_SHOW);

  return (
    <div>
      {elementsToShow.map((element, index) => (
        <div key={index} className={index !== elementsToShow.length - 1 ? gap : ''}>
          {element}
        </div>
      ))}
      {elements.length > DEFAULT_NUMBER_OF_ELEMENTS_TO_SHOW && (
        <p
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-8 cursor-pointer text-body-md text-link hover:text-midnight-400"
        >
          {isExpanded ? t(showLessText) : t(showAllText)}
        </p>
      )}
    </div>
  );
};
