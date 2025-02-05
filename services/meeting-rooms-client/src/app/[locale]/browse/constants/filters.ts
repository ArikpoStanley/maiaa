import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';

export const AMENITIES: FilterElementType[] = [
  { name: 'browse:filters.amenities.audioEquipment', isSelected: false },
  { name: 'browse:filters.amenities.breakoutSpace', isSelected: false },
  { name: 'browse:filters.amenities.catering', isSelected: false },
  { name: 'browse:filters.amenities.coffeeAndTea', isSelected: false },
  { name: 'browse:filters.amenities.flipChart', isSelected: false },
  { name: 'browse:filters.amenities.television', isSelected: false },
  { name: 'browse:filters.amenities.noteTakingMaterial', isSelected: false },
  { name: 'browse:filters.amenities.parking', isSelected: false },
  { name: 'browse:filters.amenities.printer', isSelected: false },
  { name: 'browse:filters.amenities.projector', isSelected: false },
  { name: 'browse:filters.amenities.smartBoard', isSelected: false },
  { name: 'browse:filters.amenities.videoEquipment', isSelected: false },
  { name: 'browse:filters.amenities.whiteboard', isSelected: false },
  { name: 'browse:filters.amenities.wifi', isSelected: false }
];

export const EVENT_TYPES: FilterElementType[] = [
  { name: 'browse:filters.eventTypes.businessMeeting', isSelected: false },
  { name: 'browse:filters.eventTypes.teamwork', isSelected: false },
  { name: 'browse:filters.eventTypes.workshop', isSelected: false },
  { name: 'browse:filters.eventTypes.presentation', isSelected: false },
  { name: 'browse:filters.eventTypes.kickoff', isSelected: false },
  { name: 'browse:filters.eventTypes.brainstorming', isSelected: false },
  { name: 'browse:filters.eventTypes.boardMeeting', isSelected: false },
  { name: 'browse:filters.eventTypes.privateWorkspace', isSelected: false },
  { name: 'browse:filters.eventTypes.exhibition', isSelected: false },
  { name: 'browse:filters.eventTypes.photoShoot', isSelected: false },
  { name: 'browse:filters.eventTypes.filmProduction', isSelected: false }
];

export const VENUE_OFFERINGS: FilterElementType[] = [
  { name: 'browse:filters.venueOfferings.barista', isSelected: false },
  { name: 'browse:filters.venueOfferings.cateringAvailable', isSelected: false },
  { name: 'browse:filters.venueOfferings.onsiteChef', isSelected: false },
  { name: 'browse:filters.venueOfferings.beerTasting', isSelected: false },
  { name: 'browse:filters.venueOfferings.wineTasting', isSelected: false },
  { name: 'browse:filters.venueOfferings.guidedTour', isSelected: false }
];

export const STYLES: FilterElementType[] = [
  { name: 'browse:filters.styles.bohemian', isSelected: false },
  { name: 'browse:filters.styles.charming', isSelected: false },
  { name: 'browse:filters.styles.industrial', isSelected: false },
  { name: 'browse:filters.styles.luxurious', isSelected: false },
  { name: 'browse:filters.styles.modern', isSelected: false },
  { name: 'browse:filters.styles.vibrantAndLively', isSelected: false }
];

export const ACCESSIBILITY_AND_CERTIFICATIONS: FilterElementType[] = [
  { name: 'browse:filters.accessibilityAndCertifications.easyToPark', isSelected: false },
  { name: 'browse:filters.accessibilityAndCertifications.closeToPublicTransportation', isSelected: false },
  { name: 'browse:filters.accessibilityAndCertifications.iso20121Certified', isSelected: false },
  { name: 'browse:filters.accessibilityAndCertifications.greenKeyCertified', isSelected: false }
];

export const CANCELLATION_POLICIES: FilterElementType[] = [
  { name: 'browse:cancellationPolicies.flexible.title', isSelected: false },
  { name: 'browse:cancellationPolicies.moderate.title', isSelected: false },
  { name: 'browse:cancellationPolicies.firm.title', isSelected: false },
  { name: 'browse:cancellationPolicies.strict.title', isSelected: false }
];

export const SECTIONS: FilterSectionType[] = [
  { name: 'browse:filters.amenities.title', elements: AMENITIES },
  { name: 'browse:filters.eventTypes.title', elements: EVENT_TYPES },
  { name: 'browse:filters.venueOfferings.title', elements: VENUE_OFFERINGS },
  { name: 'browse:filters.styles.title', elements: STYLES },
  { name: 'browse:filters.accessibilityAndCertifications.title', elements: ACCESSIBILITY_AND_CERTIFICATIONS },
  { name: 'browse:cancellationPolicies.titleSingular', elements: CANCELLATION_POLICIES, tooltip: true }
];

export const VENUE_PRICING: FilterTabType[] = [
  {
    label: 'browse:filters.venuePricing.any',
    isSelected: true
  },
  {
    label: 'browse:filters.venuePricing.perSpace',
    isSelected: false
  },
  {
    label: 'browse:filters.venuePricing.perPerson',
    isSelected: false
  }
];

export const LENGTHS: FilterTabType[] = [
  {
    label: 'browse:filters.length.any',
    isSelected: true
  },
  {
    label: 'browse:filters.length.halfDay',
    isSelected: false
  },
  {
    label: 'browse:filters.length.fullDay',
    isSelected: false
  }
];
