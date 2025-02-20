import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';

export const getSelectedFilterNames = (filterSections: FilterSectionType[], desiredSection: FilterSectionEnum) => {
  const section = filterSections.find(section => section.name === desiredSection);
  if (!section) return undefined;

  const selected = section.elements.filter(element => element.isSelected).map(element => element.name);

  return selected.length > 0 ? selected : undefined;
};
