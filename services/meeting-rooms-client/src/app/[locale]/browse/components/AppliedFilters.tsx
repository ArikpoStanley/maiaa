import { AppliedFiltersBox } from '@/app/[locale]/browse/components/AppliedFiltersBox';

interface IProps {
  selectedFilters: string[];
  onRemove: (name: string) => void;
}

export const AppliedFilters = ({ selectedFilters, onRemove }: IProps) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6 px-6 tablet:px-8">
      {selectedFilters.map((element, index) => (
        <AppliedFiltersBox key={index} name={element} onRemove={() => onRemove(element)} />
      ))}
    </div>
  );
};
