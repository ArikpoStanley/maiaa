import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';

export type FilterSectionType = {
  name: FilterSectionEnum;
  translation: string;
  elements: FilterElementType[];
};
