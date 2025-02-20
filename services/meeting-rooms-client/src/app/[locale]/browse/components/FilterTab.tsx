import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { useTranslation } from 'react-i18next';

interface IProps {
  tab: FilterTabType;
  onSelectTab: (tab: FilterTabType) => void;
}

export const FilterTab = ({ tab, onSelectTab }: IProps) => {
  const { t } = useTranslation();

  return (
    <div
      onClick={() => onSelectTab(tab)}
      className={`px-6 w-full flex text-center items-center hover:bg-white hover:rounded-[6px] justify-center cursor-pointer ${tab.isSelected ? 'bg-white border rounded-[6px] border-strong' : ''}`}
      key={tab.name}
    >
      <p className={`${tab.isSelected ? 'text-strong' : 'text-default'} font-medium text-label-sm`}>
        {t(tab.translation)}
      </p>
    </div>
  );
};
