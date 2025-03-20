import { createContext, Dispatch, ReactElement, SetStateAction, useEffect, useState } from 'react';
import { SearchColumnsEnum } from '@/app/[locale]/(shared)/enums/search-columns.enum';
import { useSearchParams } from 'next/navigation';
import { LocationType } from '@/data/schemas/location';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface SearchContextType {
  activeColumn: SearchColumnsEnum;
  date?: Date;
  searchLocationInput: string;
  location?: LocationType;
  numberOfGuests: number;
  isSearchModalOpen: boolean;
  isSearchCalendarModalOpen: boolean;
  isSearchbarActive: boolean;

  availableCities: LocationType[];
  availableNeighborhoods: LocationType[];

  setActiveColumn: (column: SearchColumnsEnum) => void;
  setNumberOfGuests: Dispatch<SetStateAction<number>>;
  setSearchLocationInput: (value: string) => void;
  setDate: (date: Date | undefined) => void;
  setLocation: (location?: LocationType) => void;
  setIsSearchModalOpen: (value: boolean) => void;
  setIsSearchCalendarModalOpen: (value: boolean) => void;
  setIsSearchbarActive: (value: boolean) => void;
  setAvailableCities: (value: LocationType[]) => void;
  setAvailableNeighborhoods: (value: LocationType[]) => void;
}

const defaultContextValue: SearchContextType = {
  numberOfGuests: 0,
  searchLocationInput: '',
  activeColumn: SearchColumnsEnum.None,
  isSearchModalOpen: false,
  isSearchCalendarModalOpen: false,
  isSearchbarActive: false,

  availableCities: [],
  availableNeighborhoods: [],

  setAvailableCities: () => {},
  setAvailableNeighborhoods: () => {},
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
  const [availableCities, setAvailableCities] = useLocalStorage<LocationType[]>('availableCities', []);
  const [availableNeighborhoods, setAvailableNeighborhoods] = useLocalStorage<LocationType[]>('availableNeighborhoods', []);

  const searchParams = useSearchParams();

  useEffect(() => {
    const city = searchParams.get('city') ?? undefined;
    const neighborhood = searchParams.get('neighbourhood') ?? undefined;
    const dateString = searchParams.get('date') ?? undefined;
    const numberOfGuests = searchParams.get('numberOfGuests') ?? undefined;

    if (!isNaN(Number(numberOfGuests)) && numberOfGuests) {
      setNumberOfGuests(parseInt(numberOfGuests));
    }

    if (dateString) {
      const date = new Date(dateString);
      const valid = !isNaN(date.valueOf());
      if (valid) {
        setDate(date);
      }
    }

    if (city) {
      setLocation({ city, neighborhood, country: 'Denmark' });
    }
  }, [searchParams]);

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
    availableCities,
    availableNeighborhoods,
    setAvailableCities,
    setAvailableNeighborhoods,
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
