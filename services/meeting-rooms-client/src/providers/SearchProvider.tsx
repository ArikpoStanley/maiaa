import { createContext, Dispatch, ReactElement, SetStateAction, useEffect, useState } from 'react';
import { SearchColumnsEnum } from '@/enums/search-columns.enum';
import { LocationType } from '@/types/location.type';

interface SearchContextType {
  activeColumn: SearchColumnsEnum;
  date?: Date;
  searchLocationInput: string;
  location?: LocationType;
  numberOfGuests: number;
  isSearchModalOpen: boolean;
  isSearchCalendarModalOpen: boolean;
  isSearchbarActive: boolean;

  setActiveColumn: (column: SearchColumnsEnum) => void;
  setNumberOfGuests: Dispatch<SetStateAction<number>>;
  setSearchLocationInput: (value: string) => void;
  setDate: (date: Date | undefined) => void;
  setLocation: (location?: LocationType) => void;
  setIsSearchModalOpen: (value: boolean) => void;
  setIsSearchCalendarModalOpen: (value: boolean) => void;
  setIsSearchbarActive: (value: boolean) => void;
}

const defaultContextValue: SearchContextType = {
  numberOfGuests: 0,
  searchLocationInput: '',
  activeColumn: SearchColumnsEnum.None,
  isSearchModalOpen: false,
  isSearchCalendarModalOpen: false,
  isSearchbarActive: false,
  setSearchLocationInput: () => {},
  setNumberOfGuests: () => {},
  setDate: () => {},
  setLocation: () => {},
  setActiveColumn: () => {},
  setIsSearchModalOpen: () => {},
  setIsSearchCalendarModalOpen: () => {},
  setIsSearchbarActive: () => {}
};

export const SearchContext = createContext<SearchContextType>(defaultContextValue);

export const SearchProvider = ({ children }: { children: ReactElement }) => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [location, setLocation] = useState<LocationType | undefined>(undefined);
  const [numberOfGuests, setNumberOfGuests] = useState(0);
  const [searchLocationInput, setSearchLocationInput] = useState<string>('');
  const [activeColumn, setActiveColumn] = useState<SearchColumnsEnum>(SearchColumnsEnum.None);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isSearchCalendarModalOpen, setIsSearchCalendarModalOpen] = useState(false);
  const [isSearchbarActive, setIsSearchbarActive] = useState(false);

  useEffect(() => {
    if (activeColumn !== SearchColumnsEnum.None) {
      setIsSearchbarActive(true);
    }
  }, [activeColumn]);

  const value: SearchContextType = {
    activeColumn,
    isSearchbarActive,
    date,
    location,
    numberOfGuests,
    isSearchModalOpen,
    searchLocationInput,
    isSearchCalendarModalOpen,
    setIsSearchCalendarModalOpen,
    setSearchLocationInput,
    setIsSearchModalOpen,
    setNumberOfGuests,
    setDate,
    setIsSearchbarActive,
    setLocation,
    setActiveColumn
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};
