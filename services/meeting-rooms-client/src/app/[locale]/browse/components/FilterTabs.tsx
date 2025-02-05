import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { FilterTab } from '@/app/[locale]/browse/components/FilterTab';

interface IProps {
  title: string;
  tabs: FilterTabType[];
  onSelectTab: (tab: FilterTabType) => void;
}

export const FilterTabs = ({ title, tabs, onSelectTab }: IProps) => {
  return (
    <>
      <p className="mb-4 text-label-md font-medium text-strong">{title}</p>
      <div className="bg-slate-50 p-1 rounded-sm flex h-[56px]">
        {tabs.map(tab => (
          <FilterTab key={tab.label} tab={tab} onSelectTab={onSelectTab} />
        ))}
      </div>
    </>
  );
};
