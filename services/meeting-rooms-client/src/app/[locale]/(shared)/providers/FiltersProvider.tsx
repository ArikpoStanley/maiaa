import { createContext, Dispatch, ReactElement, SetStateAction, useContext, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LENGTHS, SECTIONS, VENUE_PRICING } from '@/app/[locale]/browse/constants/filters';
import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { makeSearchQueryWithFilters } from '@/app/[locale]/(shared)/utils/make-search-query-with-filters';
import { getSearchParamsFromQuery } from '@/app/[locale]/(shared)/utils/get-search-params-from-query';
import { updateSections } from '@/app/[locale]/browse/utils/update-sections';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';
import { getSelectedFilterNames } from '@/app/[locale]/browse/utils/get-selected-filter-names';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';
import { ABSOLUTE_MAX, ABSOLUTE_MIN, NUMBER_OF_BARS_DESKTOP } from '../../browse/constants/price-ranges';
import { PriceDistribution } from '@/data/schemas/price-distribution';
import { convertPriceDistributionForMobile } from '../../browse/utils/convert-price-distribution';
import { getMeetingRooms } from '../../browse/actions';

interface IFiltersProvider {
  // Confirmed filter values
  isFiltersModalOpen: boolean;
  isCancellationPolicyModalOpen: boolean;
  filterKeyword: string;
  venuePricingTabs: FilterTabType[];
  lengthTabs: FilterTabType[];
  maximumPrice: number;
  minimumPrice: number;
  filterSections: FilterSectionType[];
  priceRange: {
    min: number;
    max: number;
  };
  totalResultsPerCurrentFilters: number;
  isFetchingTotalResults: boolean;
  // Functions
  resetFilters: () => void;
  confirmFilters: () => void;
  cancelFilters: () => void;
  setIsFiltersModalOpen: Dispatch<SetStateAction<boolean>>;
  setIsCancellationPolicyModalOpen: Dispatch<SetStateAction<boolean>>;
  setFilterKeyword: Dispatch<SetStateAction<string>>;
  setPriceRange: Dispatch<SetStateAction<{ min: number; max: number }>>;
  // Temporary setters (to be used inside the modal)
  tempVenuePricingTabs: FilterTabType[];
  setTempVenuePricingTabs: Dispatch<SetStateAction<FilterTabType[]>>;
  tempLengthTabs: FilterTabType[];
  setTempLengthTabs: Dispatch<SetStateAction<FilterTabType[]>>;
  tempMinimumPrice: number;
  setTempMinimumPrice: Dispatch<SetStateAction<number>>;
  tempMaximumPrice: number;
  setTempMaximumPrice: Dispatch<SetStateAction<number>>;
  tempFilterSections: FilterSectionType[];
  setTempFilterSections: Dispatch<SetStateAction<FilterSectionType[]>>;
  priceDistributionDesktop: PriceDistribution[];
  priceDistributionMobile: PriceDistribution[];
  handlePriceDistributionChange: (priceDistribution: PriceDistribution[]) => void;
  setTotalResultsPerCurrentFilters: Dispatch<SetStateAction<number>>;
}

const defaultContextValue: IFiltersProvider = {
  isFiltersModalOpen: false,
  isCancellationPolicyModalOpen: false,
  totalResultsPerCurrentFilters: 0,
  filterKeyword: '',
  venuePricingTabs: VENUE_PRICING,
  lengthTabs: LENGTHS,
  minimumPrice: -1,
  maximumPrice: -1,
  priceRange: { min: -1, max: -1 },
  filterSections: SECTIONS,
  isFetchingTotalResults: false,

  setTotalResultsPerCurrentFilters: () => {},
  setPriceRange: () => {},
  resetFilters: () => {},
  confirmFilters: () => {},
  cancelFilters: () => {},
  setIsFiltersModalOpen: () => {},
  setIsCancellationPolicyModalOpen: () => {},
  setFilterKeyword: () => {},

  tempVenuePricingTabs: VENUE_PRICING,
  tempLengthTabs: LENGTHS,
  tempMinimumPrice: -1,
  tempMaximumPrice: -1,
  tempFilterSections: SECTIONS,
  setTempVenuePricingTabs: () => {},
  setTempLengthTabs: () => {},
  setTempMinimumPrice: () => {},
  setTempMaximumPrice: () => {},
  setTempFilterSections: () => {},
  priceDistributionDesktop: [],
  priceDistributionMobile: [],
  handlePriceDistributionChange: () => {}
};

export const FiltersContext = createContext<IFiltersProvider>(defaultContextValue);

export const FiltersProvider = ({ children }: { children: ReactElement }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedCurrency } = useContext(LanguageContext);

  // Confirmed filter state (driving URL and app state)
  const [venuePricingTabs, setVenuePricingTabs] = useState<FilterTabType[]>(VENUE_PRICING);
  const [lengthTabs, setLengthTabs] = useState<FilterTabType[]>(LENGTHS);
  const [minimumPrice, setMinimumPrice] = useState<number>(ABSOLUTE_MIN);
  const [maximumPrice, setMaximumPrice] = useState<number>(ABSOLUTE_MAX);
  const [filterSections, setFilterSections] = useState<FilterSectionType[]>(SECTIONS);
  const [filterKeyword, setFilterKeyword] = useState<string>('');

  // Modal open state
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState<boolean>(false);
  const [isCancellationPolicyModalOpen, setIsCancellationPolicyModalOpen] = useState<boolean>(false);

  // Temporary filter state (used while the filter modal is open)
  const [tempVenuePricingTabs, setTempVenuePricingTabs] = useState<FilterTabType[]>(VENUE_PRICING);
  const [tempLengthTabs, setTempLengthTabs] = useState<FilterTabType[]>(LENGTHS);
  const [tempMinimumPrice, setTempMinimumPrice] = useState<number>(ABSOLUTE_MIN);
  const [tempMaximumPrice, setTempMaximumPrice] = useState<number>(ABSOLUTE_MAX);
  const [tempFilterSections, setTempFilterSections] = useState<FilterSectionType[]>(SECTIONS);
  const [totalResultsPerCurrentFilters, setTotalResultsPerCurrentFilters] = useState<number>(0);

  // From backend
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: ABSOLUTE_MIN, max: ABSOLUTE_MAX });
  const [priceDistributionDesktop, setPriceDistributionDesktop] = useState<
    { meeting_room_count: number; price_bucket: string }[]
  >([]);
  const [priceDistributionMobile, setPriceDistributionMobile] = useState<
    { meeting_room_count: number; price_bucket: string }[]
  >([]);
  const [isFetchingTotalResults, setIsFetchingTotalResults] = useState<boolean>(false);

  useEffect(() => {
    const getTotalNumberOfMeetingRoomsForGivenFilter = async () => {
      setIsFetchingTotalResults(true);
      const searchParams = getSearchParams();
      if (!searchParams) return;
      const { totalCount } = await getMeetingRooms(searchParams);
      setTotalResultsPerCurrentFilters(totalCount);
      setIsFetchingTotalResults(false);
    };

    getTotalNumberOfMeetingRoomsForGivenFilter();
  }, [searchParams, tempVenuePricingTabs, tempLengthTabs, tempFilterSections, tempMinimumPrice, tempMaximumPrice]);

  useEffect(() => {
    if (isFiltersModalOpen) {
      setTempVenuePricingTabs(venuePricingTabs);
      setTempLengthTabs(lengthTabs);
      setTempFilterSections(filterSections);
      setTempMinimumPrice(minimumPrice);
      setTempMaximumPrice(maximumPrice);
    }
  }, [isFiltersModalOpen, venuePricingTabs, lengthTabs, filterSections, minimumPrice, maximumPrice]);

  useEffect(() => {
    if (searchParams) {
      const parsedSearchParams = getSearchParamsFromQuery(searchParams, selectedCurrency);

      if (!parsedSearchParams) {
        return;
      }

      if (parsedSearchParams.minimumPrice !== undefined) {
        setMinimumPrice(Number(parsedSearchParams.minimumPrice));

        if (parsedSearchParams.maximumPrice !== undefined) {
          setMaximumPrice(Number(parsedSearchParams.maximumPrice));
        }

        if (parsedSearchParams.venuePricing) {
          setVenuePricingTabs(prev =>
            prev.map(tab => ({
              ...tab,
              isSelected: parsedSearchParams.venuePricing!.includes(tab.name)
            }))
          );
        }
        if (parsedSearchParams.length) {
          setLengthTabs(prev =>
            prev.map(tab => ({
              ...tab,
              isSelected: parsedSearchParams.length!.includes(tab.name)
            }))
          );
        }

        setFilterSections(prev => {
          let updated = [...prev];
          if (parsedSearchParams.amenities) {
            updated = updateSections(updated, 'amenities', parsedSearchParams.amenities?.split(','));
          }
          if (parsedSearchParams.eventTypes) {
            updated = updateSections(updated, 'eventTypes', parsedSearchParams.eventTypes?.split(','));
          }
          if (parsedSearchParams.venueOfferings) {
            updated = updateSections(updated, 'venueOfferings', parsedSearchParams.venueOfferings?.split(','));
          }
          if (parsedSearchParams.styles) {
            updated = updateSections(updated, 'styles', parsedSearchParams.styles?.split(','));
          }
          if (parsedSearchParams.accessibilityAndCertifications) {
            updated = updateSections(
              updated,
              'accessibilityAndCertifications',
              parsedSearchParams.accessibilityAndCertifications?.split(',')
            );
          }
          if (parsedSearchParams.cancellationPolicies) {
            updated = updateSections(
              updated,
              'cancellationPolicies',
              parsedSearchParams.cancellationPolicies?.split(',')
            );
          }
          return updated;
        });
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (priceRange.max > ABSOLUTE_MAX) {
      setTempMaximumPrice(ABSOLUTE_MAX);
      setMaximumPrice(ABSOLUTE_MAX);
    }
  }, [priceRange]);

  const getSearchParams = (): SearchParams | undefined => {
    const searchParamsFromQuery = getSearchParamsFromQuery(searchParams);
    if (!searchParamsFromQuery) return;
    const { city, country, neighbourhood, date, numberOfGuests } = searchParamsFromQuery;
    const venuePricing = tempVenuePricingTabs.find(tab => tab.isSelected)?.name;
    const length = tempLengthTabs.find(tab => tab.isSelected)?.name;
    const minimumPrice = tempMinimumPrice.toString();
    const maximumPrice = tempMaximumPrice.toString();
    const amenities = getSelectedFilterNames(tempFilterSections, FilterSectionEnum.Amenities);
    const eventTypes = getSelectedFilterNames(tempFilterSections, FilterSectionEnum.EventTypes);
    const venueOfferings = getSelectedFilterNames(tempFilterSections, FilterSectionEnum.VenueOfferings);
    const styles = getSelectedFilterNames(tempFilterSections, FilterSectionEnum.Styles);
    const accessibilityAndCertifications = getSelectedFilterNames(
      tempFilterSections,
      FilterSectionEnum.AccessibilityAndCertifications
    );
    const cancellationPolicies = getSelectedFilterNames(tempFilterSections, FilterSectionEnum.CancellationPolicies);

    return {
      minimumPrice,
      maximumPrice,
      venuePricing,
      length,
      city,
      country,
      neighbourhood,
      date,
      numberOfGuests,
      amenities: amenities?.join(','),
      eventTypes: eventTypes?.join(','),
      venueOfferings: venueOfferings?.join(','),
      styles: styles?.join(','),
      accessibilityAndCertifications: accessibilityAndCertifications?.join(','),
      cancellationPolicies: cancellationPolicies?.join(',')
    };
  };

  const confirmFilters = () => {
    setVenuePricingTabs(tempVenuePricingTabs);
    setLengthTabs(tempLengthTabs);
    setMinimumPrice(tempMinimumPrice);
    setMaximumPrice(tempMaximumPrice);
    setFilterSections(tempFilterSections);
    setIsFiltersModalOpen(false);

    const searchParams = getSearchParams();

    if (!searchParams) return;

    const queryString = makeSearchQueryWithFilters(searchParams);

    router.push(`?${queryString}`);
  };

  const cancelFilters = () => {
    setIsFiltersModalOpen(false);
  };

  const handlePriceDistributionChange = (priceDistribution: PriceDistribution[]) => {
    if (priceDistribution.length !== NUMBER_OF_BARS_DESKTOP) {
      return;
    }
    setPriceDistributionDesktop(priceDistribution);

    const mobileDistribution = convertPriceDistributionForMobile(priceDistribution);
    setPriceDistributionMobile(mobileDistribution);
  };

  const resetFilters = () => {
    setFilterKeyword('');
    setVenuePricingTabs(VENUE_PRICING);
    setTempVenuePricingTabs(VENUE_PRICING);
    setLengthTabs(LENGTHS);
    setTempLengthTabs(LENGTHS);
    setFilterSections(SECTIONS);
    setTempFilterSections(SECTIONS);
    setMinimumPrice(ABSOLUTE_MIN);
    setMaximumPrice(ABSOLUTE_MAX);
    setTempMinimumPrice(ABSOLUTE_MIN);
    setTempMaximumPrice(ABSOLUTE_MAX);
    if (priceRange.max > ABSOLUTE_MAX) {
      setTempMaximumPrice(ABSOLUTE_MAX);
      setMaximumPrice(ABSOLUTE_MAX);
    }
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
        priceRange,
        setPriceRange,
        resetFilters,
        confirmFilters,
        cancelFilters,
        setIsFiltersModalOpen,
        setIsCancellationPolicyModalOpen,
        setFilterKeyword,
        tempVenuePricingTabs,
        tempLengthTabs,
        tempMinimumPrice,
        tempMaximumPrice,
        tempFilterSections,
        setTempVenuePricingTabs,
        setTempLengthTabs,
        setTempMinimumPrice,
        setTempMaximumPrice,
        setTempFilterSections,
        priceDistributionDesktop,
        priceDistributionMobile,
        handlePriceDistributionChange,
        totalResultsPerCurrentFilters,
        isFetchingTotalResults,
        setTotalResultsPerCurrentFilters
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};
