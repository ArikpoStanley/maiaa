import { MeetingRoomType } from '@/data/schemas/meeting-room';
import { createContext, useState } from 'react';

interface IBrowsePageProvider {
  meetingRooms: MeetingRoomType[];
  priceRange: {
    min: number;
    max: number;
  };
  pagination: {
    pageNumber: number;
    pageSize: number;
    hasNext: boolean;
  };
  setMeetingRooms: (meetingRooms: MeetingRoomType[]) => void;
  setPriceRange: (priceRange: { min: number; max: number }) => void;
  setPagination: (pagination: { pageNumber: number; pageSize: number; hasNext: boolean }) => void;
}

const defaultContextValue: IBrowsePageProvider = {
  meetingRooms: [],
  priceRange: { min: 0, max: 0 },
  pagination: { pageNumber: 1, pageSize: 10, hasNext: false },
  setMeetingRooms: () => {},
  setPriceRange: () => {},
  setPagination: () => {}
};

export const BrowsePageContext = createContext<IBrowsePageProvider>(defaultContextValue);

export const BrowsePageProvider = ({ children }: { children: React.ReactNode }) => {
  const [meetingRooms, setMeetingRooms] = useState<MeetingRoomType[]>([]);
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 0 });
  const [pagination, setPagination] = useState<{ pageNumber: number; pageSize: number; hasNext: boolean }>({
    pageNumber: 1,
    pageSize: 10,
    hasNext: false
  });

  return (
    <BrowsePageContext.Provider
      value={{
        meetingRooms,
        priceRange,
        pagination,
        setMeetingRooms,
        setPriceRange,
        setPagination
      }}
    >
      {children}
    </BrowsePageContext.Provider>
  );
};
