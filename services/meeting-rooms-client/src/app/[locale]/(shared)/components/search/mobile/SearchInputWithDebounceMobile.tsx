import React, { ChangeEvent, InputHTMLAttributes, useContext, useEffect, useRef } from 'react';
import { fetchLocations } from '@/app/[locale]/(shared)/actions/actions';
import { mapAvailableLocationsToLocationType } from '@/app/[locale]/(shared)/components/search/utils/map-available-locations-to-location-type';
import { useDebounce } from '@/app/[locale]/(shared)/hooks/useDebounce';
import { SearchContext } from '@/app/[locale]/(shared)/providers/SearchProvider';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const SearchInputWithDebounceMobile = ({ id, label, onChange, ...rest }: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { searchLocationInput, setAvailableCities, setAvailableNeighborhoods, setSearchLocationInput, setLocation } =
    useContext(SearchContext);
  const debouncedSearchTerm = useDebounce(searchLocationInput, 300);

  useEffect(() => {
    const fetchLocation = async () => {
      if (debouncedSearchTerm.length > 1) {
        const results = await fetchLocations(debouncedSearchTerm);
        if (results) {
          const { availableCities, availableNeighborhoods } = mapAvailableLocationsToLocationType(results);
          setAvailableCities(availableCities);
          setAvailableNeighborhoods(availableNeighborhoods);
        }
      }
    };
    void fetchLocation();
  }, [debouncedSearchTerm]);

  const filterInput = (event: ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = event.target.value.replace(/[^\x20-\x7E]/g, '');

    if (inputRef.current) {
      inputRef.current.value = sanitizedValue;
    }

    setSearchLocationInput(sanitizedValue);
    if (!sanitizedValue) {
      setAvailableNeighborhoods([]);
      setAvailableCities([]);
      setLocation(undefined);
    }
  };

  return (
    <div className="relative rounded-sm bg-white px-4 py-3 border border-nebula-100 shadow-sm">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium">
          {label}
        </label>
      )}
      <input
        {...rest}
        id={id}
        className="block w-full text-strong focus:placeholder:text-disabled border-none focus:ring-0 p-0 placeholder:text-placeholder text-body-md"
        onChange={filterInput}
        ref={inputRef}
      />
    </div>
  );
};
