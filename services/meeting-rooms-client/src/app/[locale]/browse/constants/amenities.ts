import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';
import { AmenitiesEnum } from '@/app/[locale]/browse/enums/amenities.enum';

export const AMENITIES: FilterElementType[] = [
  {
    name: AmenitiesEnum.AudioEquipment,
    translation: 'browse:filters.amenities.audioEquipment',
    isSelected: false
  },
  {
    name: AmenitiesEnum.BreakoutSpace,
    translation: 'browse:filters.amenities.breakoutSpace',
    isSelected: false
  },
  {
    name: AmenitiesEnum.CoffeeAndTea,
    translation: 'browse:filters.amenities.coffeeAndTea',
    isSelected: false
  },
  {
    name: AmenitiesEnum.FlipChart,
    translation: 'browse:filters.amenities.flipChart',
    isSelected: false
  },
  {
    name: AmenitiesEnum.FreeParking,
    translation: 'browse:filters.amenities.freeParking',
    isSelected: false
  },
  {
    name: AmenitiesEnum.LoungeArea,
    translation: 'browse:filters.amenities.loungeArea',
    isSelected: false
  },
  {
    name: AmenitiesEnum.NoteTakingMaterial,
    translation: 'browse:filters.amenities.noteTakingMaterial',
    isSelected: false
  },
  {
    name: AmenitiesEnum.Printer,
    translation: 'browse:filters.amenities.printer',
    isSelected: false
  },
  {
    name: AmenitiesEnum.Projector,
    translation: 'browse:filters.amenities.projector',
    isSelected: false
  },
  {
    name: AmenitiesEnum.SmartBoard,
    translation: 'browse:filters.amenities.smartBoard',
    isSelected: false
  },
  {
    name: AmenitiesEnum.Television,
    translation: 'browse:filters.amenities.television',
    isSelected: false
  },
  {
    name: AmenitiesEnum.VideoEquipment,
    translation: 'browse:filters.amenities.videoEquipment',
    isSelected: false
  },
  {
    name: AmenitiesEnum.Whiteboard,
    translation: 'browse:filters.amenities.whiteboard',
    isSelected: false
  },
  {
    name: AmenitiesEnum.Wifi,
    translation: 'browse:filters.amenities.wifi',
    isSelected: false
  }
];
