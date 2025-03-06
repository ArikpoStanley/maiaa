import { MeetingRoomDetailsSectionType } from '@/app/[locale]/browse/[id]/types/meeting-room-details-section.type';
import { MeetingRoomDetailsSectionEnum } from '@/app/[locale]/browse/[id]/enums/meeting-room-details-section.enum';

export const MEETING_ROOM_DETAILS_SECTIONS: MeetingRoomDetailsSectionType[] = [
  {
    id: MeetingRoomDetailsSectionEnum.Pricing,
    label: 'browse:details.pricing'
  },
  {
    id: MeetingRoomDetailsSectionEnum.Description,
    label: 'browse:details.description'
  },
  {
    id: MeetingRoomDetailsSectionEnum.Amenities,
    label: 'browse:details.amenities'
  },
  {
    id: MeetingRoomDetailsSectionEnum.YourHost,
    label: 'browse:details.yourHost'
  },
  {
    id: MeetingRoomDetailsSectionEnum.AddOns,
    label: 'browse:details.addOns'
  },
  {
    id: MeetingRoomDetailsSectionEnum.LocationAndHours,
    label: 'browse:details.locationAndHours'
  }
];
