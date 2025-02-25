import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';
import { VenueOfferingsEnum } from '@/app/[locale]/browse/enums/venue-offerings.enum';

export const VENUE_OFFERINGS: FilterElementType[] = [
  {
    name: VenueOfferingsEnum.Barista,
    translation: 'browse:filters.venueOfferings.barista',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.BeerTasting,
    translation: 'browse:filters.venueOfferings.beerTasting',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.Catering,
    translation: 'browse:filters.venueOfferings.catering',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.Excursions,
    translation: 'browse:filters.venueOfferings.excursions',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.GuidedTours,
    translation: 'browse:filters.venueOfferings.guidedTours',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.GroupActivities,
    translation: 'browse:filters.venueOfferings.groupActivities',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.OnsiteChef,
    translation: 'browse:filters.venueOfferings.onsiteChef',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.WineTasting,
    translation: 'browse:filters.venueOfferings.wineTasting',
    isSelected: false
  }
];
