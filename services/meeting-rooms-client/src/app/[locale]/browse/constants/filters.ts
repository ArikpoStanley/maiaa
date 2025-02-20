import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { AMENITIES } from '@/app/[locale]/browse/constants/amenities';
import { EVENT_TYPES } from '@/app/[locale]/browse/constants/event-types';
import { VENUE_OFFERINGS } from '@/app/[locale]/browse/constants/venue-offerings';
import { STYLES } from '@/app/[locale]/browse/constants/styles';
import { ACCESSIBILITY_AND_CERTIFICATIONS } from '@/app/[locale]/browse/constants/accessibilities';
import { CANCELLATION_POLICIES } from '@/app/[locale]/browse/constants/cancellation-policies';
import { VenuePricingEnum } from '@/app/[locale]/browse/enums/venue-pricing.enum';
import { VenueLengthEnum } from '@/app/[locale]/browse/enums/venue-length.enum';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';

export const SECTIONS: FilterSectionType[] = [
  {
    name: FilterSectionEnum.Amenities,
    translation: 'browse:filters.amenities.title',
    elements: AMENITIES
  },
  {
    name: FilterSectionEnum.EventTypes,
    translation: 'browse:filters.eventTypes.title',
    elements: EVENT_TYPES
  },
  {
    name: FilterSectionEnum.VenueOfferings,
    translation: 'browse:filters.venueOfferings.title',
    elements: VENUE_OFFERINGS
  },
  {
    name: FilterSectionEnum.Styles,
    translation: 'browse:filters.styles.title',
    elements: STYLES
  },
  {
    name: FilterSectionEnum.AccessibilityAndCertifications,
    translation: 'browse:filters.accessibilityAndCertifications.title',
    elements: ACCESSIBILITY_AND_CERTIFICATIONS
  },
  {
    name: FilterSectionEnum.CancellationPolicies,
    translation: 'browse:cancellationPolicies.titleSingular',
    elements: CANCELLATION_POLICIES
  }
];
export const VENUE_PRICING: FilterTabType[] = [
  {
    name: VenuePricingEnum.Any,
    translation: 'browse:filters.venuePricing.any',
    isSelected: true
  },
  {
    name: VenuePricingEnum.PerSpace,
    translation: 'browse:filters.venuePricing.perSpace',
    isSelected: false
  },
  {
    name: VenuePricingEnum.PerPerson,
    translation: 'browse:filters.venuePricing.perPerson',
    isSelected: false
  }
];

export const LENGTHS: FilterTabType[] = [
  {
    name: VenueLengthEnum.Any,
    translation: 'browse:filters.length.any',
    isSelected: true
  },
  {
    name: VenueLengthEnum.HalfDay,
    translation: 'browse:filters.length.halfDay',
    isSelected: false
  },
  {
    name: VenueLengthEnum.FullDay,
    translation: 'browse:filters.length.fullDay',
    isSelected: false
  }
];
