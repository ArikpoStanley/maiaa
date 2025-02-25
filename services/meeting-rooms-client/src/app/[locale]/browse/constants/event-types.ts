import { EventTypesEnum } from '@/app/[locale]/browse/enums/event-types.enum';
import { FilterElementType } from '@/app/[locale]/browse/types/filter-element.type';

export const EVENT_TYPES: FilterElementType[] = [
  {
    name: EventTypesEnum.BoardMeeting,
    translation: 'browse:filters.eventTypes.boardMeeting',
    isSelected: false
  },
  {
    name: EventTypesEnum.Brainstorming,
    translation: 'browse:filters.eventTypes.brainstorming',
    isSelected: false
  },
  {
    name: EventTypesEnum.Exhibition,
    translation: 'browse:filters.eventTypes.exhibition',
    isSelected: false
  },
  {
    name: EventTypesEnum.FilmProduction,
    translation: 'browse:filters.eventTypes.filmProduction',
    isSelected: false
  },
  {
    name: EventTypesEnum.Kickoff,
    translation: 'browse:filters.eventTypes.kickoff',
    isSelected: false
  },
  {
    name: EventTypesEnum.Meeting,
    translation: 'browse:filters.eventTypes.meeting',
    isSelected: false
  },
  {
    name: EventTypesEnum.Offsite,
    translation: 'browse:filters.eventTypes.offsite',
    isSelected: false
  },
  {
    name: EventTypesEnum.PhotoShoot,
    translation: 'browse:filters.eventTypes.photoShoot',
    isSelected: false
  },
  {
    name: EventTypesEnum.Presentation,
    translation: 'browse:filters.eventTypes.presentation',
    isSelected: false
  },
  {
    name: EventTypesEnum.PrivateWorkspace,
    translation: 'browse:filters.eventTypes.privateWorkspace',
    isSelected: false
  },
  {
    name: EventTypesEnum.Teamwork,
    translation: 'browse:filters.eventTypes.teamwork',
    isSelected: false
  },
  {
    name: EventTypesEnum.Workshop,
    translation: 'browse:filters.eventTypes.workshop',
    isSelected: false
  }
];
