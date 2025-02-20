import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';
import { StylesEnum } from '@/app/[locale]/browse/enums/styles.enum';

export const STYLES: FilterElementType[] = [
  {
    name: StylesEnum.Bohemian,
    translation: 'browse:filters.styles.bohemian',
    isSelected: false
  },
  {
    name: StylesEnum.Charming,
    translation: 'browse:filters.styles.charming',
    isSelected: false
  },
  {
    name: StylesEnum.Industrial,
    translation: 'browse:filters.styles.industrial',
    isSelected: false
  },
  {
    name: StylesEnum.Luxurious,
    translation: 'browse:filters.styles.luxurious',
    isSelected: false
  },
  {
    name: StylesEnum.Modern,
    translation: 'browse:filters.styles.modern',
    isSelected: false
  },
  {
    name: StylesEnum.VibrantAndLively,
    translation: 'browse:filters.styles.vibrantAndLively',
    isSelected: false
  }
];
