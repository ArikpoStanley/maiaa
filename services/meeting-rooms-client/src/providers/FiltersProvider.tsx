import { createContext, Dispatch, ReactElement, SetStateAction, useState } from 'react';
import { LENGTHS, SECTIONS, VENUE_PRICING } from '@/app/[locale]/browse/constants/filters';
import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { MAX, MIN } from '@/app/[locale]/browse/constants/price-ranges';

interface IFiltersProvider {
  isFiltersModalOpen: boolean;
  isCancellationPolicyModalOpen: boolean;
  filterKeyword: string;
  venuePricingTabs: FilterTabType[];
  lengthTabs: FilterTabType[];
  maximumPrice: number;
  minimumPrice: number;
  filterSections: FilterSectionType[];

  resetFilters: () => void;
  setIsFiltersModalOpen: Dispatch<SetStateAction<boolean>>;
  setFilterKeyword: Dispatch<SetStateAction<string>>;
  setVenuePricingTabs: Dispatch<SetStateAction<FilterTabType[]>>;
  setLengthTabs: Dispatch<SetStateAction<FilterTabType[]>>;
  setMinimumPrice: Dispatch<SetStateAction<number>>;
  setMaximumPrice: Dispatch<SetStateAction<number>>;
  setFilterSections: Dispatch<SetStateAction<FilterSectionType[]>>;
  setIsCancellationPolicyModalOpen: Dispatch<SetStateAction<boolean>>;
}

const defaultContextValue: IFiltersProvider = {
  isFiltersModalOpen: false,
  isCancellationPolicyModalOpen: false,
  filterKeyword: '',
  venuePricingTabs: [],
  lengthTabs: [],
  minimumPrice: 0,
  maximumPrice: 0,
  filterSections: [],

  setIsFiltersModalOpen: () => {},
  setIsCancellationPolicyModalOpen: () => {},
  setFilterKeyword: () => {},
  setVenuePricingTabs: () => {},
  setLengthTabs: () => {},
  setMinimumPrice: () => {},
  setMaximumPrice: () => {},
  setFilterSections: () => {},
  resetFilters: () => {}
};

export const FiltersContext = createContext<IFiltersProvider>(defaultContextValue);

export const FiltersProvider = ({ children }: { children: ReactElement }) => {
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState<boolean>(false);
  const [isCancellationPolicyModalOpen, setIsCancellationPolicyModalOpen] = useState<boolean>(false);
  const [filterKeyword, setFilterKeyword] = useState<string>('');
  const [venuePricingTabs, setVenuePricingTabs] = useState<FilterTabType[]>(VENUE_PRICING);
  const [lengthTabs, setLengthTabs] = useState<FilterTabType[]>(LENGTHS);
  const [minimumPrice, setMinimumPrice] = useState<number>(MIN);
  const [maximumPrice, setMaximumPrice] = useState<number>(MAX);
  const [filterSections, setFilterSections] = useState<FilterSectionType[]>(SECTIONS);

  const resetFilters = () => {
    setFilterKeyword('');
    setVenuePricingTabs(VENUE_PRICING);
    setLengthTabs(LENGTHS);
    setMinimumPrice(MIN);
    setMaximumPrice(MAX);
    setFilterSections(SECTIONS);
  };

  return (
    <FiltersContext.Provider
      value={{
        isFiltersModalOpen,
        isCancellationPolicyModalOpen,
        filterKeyword,
        venuePricingTabs,
        lengthTabs,
        minimumPrice,
        maximumPrice,
        filterSections,
        setIsFiltersModalOpen,
        setIsCancellationPolicyModalOpen,
        setFilterKeyword,
        setVenuePricingTabs,
        setLengthTabs,
        setMinimumPrice,
        setMaximumPrice,
        setFilterSections,
        resetFilters
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};
