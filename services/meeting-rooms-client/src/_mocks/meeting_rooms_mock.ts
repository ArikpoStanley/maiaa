import { MeetingRoomType } from '@/data/schemas/meeting-room';

const names = [
  'Nice meeting room in Vestebro',
  'Cozy meeting room in the Centre',
  'Designer meeting room',
  'Nice vibes in Enghave',
  'Nice location in Nørrebro',
  'Designer lounge in Frederiksberg'
];
const MEETING_ROOM: MeetingRoomType = {
  id: '0',
  name: 'Meeting Room Name',
  description:
    'Lorem ipsum dolor sit amet consectetur. Ligula lacus pulvinar etiam sed adipiscing est. Sagittis erat a faucibus eget sed eget faucibus',
  location: {
    city: 'Copenhagen',
    neighborhood: 'Vesterbro'
  },
  capacity: 18,
  price: 600,
  image: '/images/meeting-rooms/meeting-room-example.png'
};

const getMeetingRoom = (index: number): MeetingRoomType => {
  return {
    ...MEETING_ROOM,
    name: names[index - 1],
    id: index.toString(),
    image: `/images/meeting-rooms/meeting-room-${index}.webp`
  };
};

export const MEETING_ROOMS: MeetingRoomType[] = [
  getMeetingRoom(1),
  getMeetingRoom(2),
  getMeetingRoom(3),
  getMeetingRoom(4),
  getMeetingRoom(5),
  getMeetingRoom(6)
];
