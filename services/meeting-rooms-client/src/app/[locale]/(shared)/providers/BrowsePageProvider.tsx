import { MeetingRoomType } from '@/data/schemas/meeting-room';
import { createContext, useState } from 'react';

interface IBrowsePageProvider {
  meetingRooms: MeetingRoomType[];
  pagination: {
    pageNumber: number;
    pageSize: number;
    hasNext: boolean;
  };
  setMeetingRooms: (meetingRooms: MeetingRoomType[]) => void;
  setPagination: (pagination: { pageNumber: number; pageSize: number; hasNext: boolean }) => void;
}

const defaultContextValue: IBrowsePageProvider = {
  meetingRooms: [],
  pagination: { pageNumber: 1, pageSize: 10, hasNext: false },
  setMeetingRooms: () => {},
  setPagination: () => {}
};

export const BrowsePageContext = createContext<IBrowsePageProvider>(defaultContextValue);

export const BrowsePageProvider = ({ children }: { children: React.ReactNode }) => {
  const [meetingRooms, setMeetingRooms] = useState<MeetingRoomType[]>([]);
  const [pagination, setPagination] = useState<{ pageNumber: number; pageSize: number; hasNext: boolean }>({
    pageNumber: 1,
    pageSize: 10,
    hasNext: false
  });

  return (
    <BrowsePageContext.Provider
      value={{
        meetingRooms,
        pagination,
        setMeetingRooms,
        setPagination
      }}
    >
      {children}
    </BrowsePageContext.Provider>
  );
};
