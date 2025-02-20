import {FilterElementType} from "@/app/[locale]/browse/types/filter-element.type";
import {VenueOfferingsEnum} from "@/app/[locale]/browse/enums/venue-offerings.enum";

export const VENUE_OFFERINGS: FilterElementType[] = [
  {
    name: VenueOfferingsEnum.Barista,
    translation: 'browse:filters.venueOfferings.barista',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.CateringAvailable,
    translation: 'browse:filters.venueOfferings.cateringAvailable',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.OnsiteChef,
    translation: 'browse:filters.venueOfferings.onsiteChef',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.BeerTasting,
    translation: 'browse:filters.venueOfferings.beerTasting',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.WineTasting,
    translation: 'browse:filters.venueOfferings.wineTasting',
    isSelected: false
  },
  {
    name: VenueOfferingsEnum.GuidedTour,
    translation: 'browse:filters.venueOfferings.guidedTour',
    isSelected: false
  }
];
