import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MeetingRoom } from '@/app/[locale]/browse/types/meeting-rooms.type';

interface MeetingRoomState {
  meetingRoom: MeetingRoom | null;
  setMeetingRoom: (room: MeetingRoom) => void;
}

export const useMeetingRoomStore = create<MeetingRoomState>()(
  persist(
    set => ({
      meetingRoom: null,
      setMeetingRoom: room => set({ meetingRoom: room })
    }),
    {
      name: 'meeting-room-storage'
    }
  )
);
