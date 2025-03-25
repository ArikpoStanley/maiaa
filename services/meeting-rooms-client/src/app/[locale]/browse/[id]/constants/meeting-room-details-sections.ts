import { MeetingRoomDetailsSectionType } from '@/app/[locale]/browse/[id]/types/meeting-room-details-section.type';
import { MeetingRoomDetailsSectionEnum } from '@/app/[locale]/browse/[id]/enums/meeting-room-details-section.enum';

export const MEETING_ROOM_DETAILS_SECTIONS: MeetingRoomDetailsSectionType[] = [
  {
    id: MeetingRoomDetailsSectionEnum.Overview,
    label: 'browse:details.overview'
  },
  {
    id: MeetingRoomDetailsSectionEnum.Details,
    label: 'browse:details.details'
  },
  {
    id: MeetingRoomDetailsSectionEnum.Amenities,
    label: 'browse:details.amenitiesAndOfferings'
  },
  {
    id: MeetingRoomDetailsSectionEnum.YourHost,
    label: 'browse:details.yourHost'
  },
  {
    id: MeetingRoomDetailsSectionEnum.AddOns,
    label: 'browse:details.experiencesAndAddOns'
  },
  {
    id: MeetingRoomDetailsSectionEnum.LocationAndHours,
    label: 'browse:details.locationAndHours'
  }
];

export const OTHER_SPACES_CARD_WIDTH = 400;
export const OTHER_SPACES_GAP = 48;
export const OTHER_SPACES_VISIBLE_CARDS = 3;
