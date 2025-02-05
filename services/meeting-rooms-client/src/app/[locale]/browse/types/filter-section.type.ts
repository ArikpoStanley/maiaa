import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';

export type FilterSectionType = {
  name: string;
  elements: FilterElementType[];
  tooltip?: boolean;
};
