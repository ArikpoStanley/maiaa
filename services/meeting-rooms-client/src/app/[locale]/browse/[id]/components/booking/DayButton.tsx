// DayButton.tsx
import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

interface DayButtonProps {
  day: number;
  onClick: () => void;
  isSelected: boolean;
}

const DayButton: React.FC<DayButtonProps> = ({ day, onClick, isSelected }) => {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={onClick}
      className={classNames(
        'py-2 px-4 flex justify-center items-center gap-[10px] rounded-full border text-body-xs focus:outline-nebula-400 transition-colors duration-150 ease-in-out',
        {
          'bg-white text-strong border-nebula-100 hover:bg-zinc-50 active:bg-zinc-100 disabled:bg-white disabled:text-nebula-200':
            !isSelected,
          'bg-midnight text-white border-midnight': isSelected
        }
      )}
    >
      +{day} {day > 1 ? t('browse:booking.days') : t('browse:booking.day')}
    </button>
  );
};

export default DayButton;
