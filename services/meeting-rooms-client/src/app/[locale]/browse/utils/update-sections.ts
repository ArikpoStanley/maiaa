import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';

export const updateSections = (sections: FilterSectionType[], key: string, selectedValues: string[] | undefined) => {
  if (!selectedValues) return sections;
  return sections.map(section => {
    if (section.name === key) {
      return {
        ...section,
        elements: section.elements.map(el => ({
          ...el,
          isSelected: selectedValues.includes(el.name)
        }))
      };
    }
    return section;
  });
};
