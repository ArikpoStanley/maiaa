import { createContext, Dispatch, ReactElement, SetStateAction, useContext, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LENGTHS, SECTIONS, VENUE_PRICING } from '@/app/[locale]/browse/constants/filters';
import { FilterSectionType } from '@/app/[locale]/browse/types/filter-section.type';
import { FilterTabType } from '@/app/[locale]/browse/types/filter-tab';
import { MAX, MIN } from '@/app/[locale]/browse/constants/price-ranges';
import { makeSearchQueryWithFilters } from '@/app/[locale]/(shared)/utils/make-search-query-with-filters';
import { getSearchParamsFromQuery } from '@/app/[locale]/(shared)/utils/get-search-params-from-query';
import { updateSections } from '@/app/[locale]/browse/utils/update-sections';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { FilterSectionEnum } from '@/app/[locale]/browse/enums/filter-section.enum';
import { getSelectedFilterNames } from '@/app/[locale]/browse/utils/get-selected-filter-names';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';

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
  // Functions
  resetFilters: () => void;
  confirmFilters: () => void;
  cancelFilters: () => void;
  setIsFiltersModalOpen: Dispatch<SetStateAction<boolean>>;
  setIsCancellationPolicyModalOpen: Dispatch<SetStateAction<boolean>>;
  setFilterKeyword: Dispatch<SetStateAction<string>>;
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
}

const defaultContextValue: IFiltersProvider = {
  isFiltersModalOpen: false,
  isCancellationPolicyModalOpen: false,
  filterKeyword: '',
  venuePricingTabs: VENUE_PRICING,
  lengthTabs: LENGTHS,
  minimumPrice: MIN,
  maximumPrice: MAX,
  filterSections: SECTIONS,

  resetFilters: () => {},
  confirmFilters: () => {},
  cancelFilters: () => {},
  setIsFiltersModalOpen: () => {},
  setIsCancellationPolicyModalOpen: () => {},
  setFilterKeyword: () => {},

  tempVenuePricingTabs: VENUE_PRICING,
  tempLengthTabs: LENGTHS,
  tempMinimumPrice: MIN,
  tempMaximumPrice: MAX,
  tempFilterSections: SECTIONS,
  setTempVenuePricingTabs: () => {},
  setTempLengthTabs: () => {},
  setTempMinimumPrice: () => {},
  setTempMaximumPrice: () => {},
  setTempFilterSections: () => {}
};

export const FiltersContext = createContext<IFiltersProvider>(defaultContextValue);

export const FiltersProvider = ({ children }: { children: ReactElement }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedCurrency } = useContext(LanguageContext);

  // Confirmed filter state (driving URL and app state)
  const [venuePricingTabs, setVenuePricingTabs] = useState<FilterTabType[]>(VENUE_PRICING);
  const [lengthTabs, setLengthTabs] = useState<FilterTabType[]>(LENGTHS);
  const [minimumPrice, setMinimumPrice] = useState<number>(MIN);
  const [maximumPrice, setMaximumPrice] = useState<number>(MAX);
  const [filterSections, setFilterSections] = useState<FilterSectionType[]>(SECTIONS);
  const [filterKeyword, setFilterKeyword] = useState<string>('');

  // Modal open state
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState<boolean>(false);
  const [isCancellationPolicyModalOpen, setIsCancellationPolicyModalOpen] = useState<boolean>(false);

  // Temporary filter state (used while the filter modal is open)
  const [tempVenuePricingTabs, setTempVenuePricingTabs] = useState<FilterTabType[]>(VENUE_PRICING);
  const [tempLengthTabs, setTempLengthTabs] = useState<FilterTabType[]>(LENGTHS);
  const [tempMinimumPrice, setTempMinimumPrice] = useState<number>(MIN);
  const [tempMaximumPrice, setTempMaximumPrice] = useState<number>(MAX);
  const [tempFilterSections, setTempFilterSections] = useState<FilterSectionType[]>(SECTIONS);

  useEffect(() => {
    setTempMinimumPrice(minimumPrice);
    setTempMaximumPrice(maximumPrice);
    setTempVenuePricingTabs(venuePricingTabs);
    setTempLengthTabs(lengthTabs);
    setTempFilterSections(filterSections);
  }, [minimumPrice, maximumPrice, venuePricingTabs, lengthTabs, filterSections]);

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
            updated = updateSections(updated, 'amenities', parsedSearchParams.amenities);
          }
          if (parsedSearchParams.eventTypes) {
            updated = updateSections(updated, 'eventTypes', parsedSearchParams.eventTypes);
          }
          if (parsedSearchParams.venueOfferings) {
            updated = updateSections(updated, 'venueOfferings', parsedSearchParams.venueOfferings);
          }
          if (parsedSearchParams.styles) {
            updated = updateSections(updated, 'styles', parsedSearchParams.styles);
          }
          if (parsedSearchParams.accessibilityAndCertifications) {
            updated = updateSections(
              updated,
              'accessibilityAndCertifications',
              parsedSearchParams.accessibilityAndCertifications
            );
          }
          if (parsedSearchParams.cancellationPolicies) {
            updated = updateSections(updated, 'cancellationPolicies', parsedSearchParams.cancellationPolicies);
          }
          return updated;
        });
      }
    }
  }, [searchParams]);

  // When opening the modal, initialize the temporary state with the confirmed state.
  useEffect(() => {
    if (isFiltersModalOpen) {
      setTempVenuePricingTabs(venuePricingTabs);
      setTempLengthTabs(lengthTabs);
      setTempMinimumPrice(minimumPrice);
      setTempMaximumPrice(maximumPrice);
      setTempFilterSections(filterSections);
    }
  }, [isFiltersModalOpen, venuePricingTabs, lengthTabs, minimumPrice, maximumPrice, filterSections]);

  const confirmFilters = () => {
    setVenuePricingTabs(tempVenuePricingTabs);
    setLengthTabs(tempLengthTabs);
    setMinimumPrice(tempMinimumPrice);
    setMaximumPrice(tempMaximumPrice);
    setFilterSections(tempFilterSections);
    setIsFiltersModalOpen(false);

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

    const options: SearchParams = {
      minimumPrice,
      maximumPrice,
      venuePricing,
      length,
      city,
      country,
      neighbourhood,
      date,
      numberOfGuests,
      amenities,
      eventTypes,
      venueOfferings,
      styles,
      accessibilityAndCertifications,
      cancellationPolicies
    };

    const queryString = makeSearchQueryWithFilters(options);

    router.push(`?${queryString}`);
  };

  const cancelFilters = () => {
    setIsFiltersModalOpen(false);
  };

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
        setTempFilterSections
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};
