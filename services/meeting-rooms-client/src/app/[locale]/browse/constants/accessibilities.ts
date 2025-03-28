import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';
import { AccessibilityAndCertificationsEnum } from '@/app/[locale]/browse/enums/accessibility-certifications.enum';

export const ACCESSIBILITY_AND_CERTIFICATIONS: FilterElementType[] = [
  {
    name: AccessibilityAndCertificationsEnum.EasyToPark,
    translation: 'browse:filters.accessibilityAndCertifications.easyToPark',
    isSelected: false
  },
  {
    name: AccessibilityAndCertificationsEnum.CloseToPublicTransportation,
    translation: 'browse:filters.accessibilityAndCertifications.closeToPublicTransportation',
    isSelected: false
  },
  {
    name: AccessibilityAndCertificationsEnum.GreenKeyCertified,
    translation: 'browse:filters.accessibilityAndCertifications.greenKeyCertified',
    isSelected: false
  },
  {
    name: AccessibilityAndCertificationsEnum.Iso20121Certified,
    translation: 'browse:filters.accessibilityAndCertifications.iso20121Certified',
    isSelected: false
  },
  {
    name: AccessibilityAndCertificationsEnum.WheelchairAccessible,
    translation: 'browse:filters.accessibilityAndCertifications.wheelchairAccessible',
    isSelected: false
  }
];
