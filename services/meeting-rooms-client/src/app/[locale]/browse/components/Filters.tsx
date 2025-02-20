'use client';

import { useTranslation } from 'react-i18next';
import React, { useContext } from 'react';
import { FilterTabs } from '@/app/[locale]/browse/components/FilterTabs';
import { FilterSection } from '@/app/[locale]/browse/components/FilterSection';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import { PriceRange } from '@/app/[locale]/browse/components/PriceRange';
import { Separator } from '@/app/[locale]/(shared)/components/Separator';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import { AppliedFilters } from '@/app/[locale]/browse/components/AppliedFilters';
import { SpecificKeywordsBox } from '@/app/[locale]/browse/components/SpecificKeywordsBox';

export const Filters = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const {
    tempVenuePricingTabs,
    tempLengthTabs,
    tempFilterSections,
    setTempFilterSections,
    setTempLengthTabs,
    setTempVenuePricingTabs,
    setFilterKeyword
  } = useContext(FiltersContext);

  const updateFilterElementSelection = (name: string, isSelected: boolean) => {
    setTempFilterSections(prev =>
      prev.map(section => ({
        ...section,
        elements: section.elements.map(element => ({
          ...element,
          isSelected: element.name === name ? isSelected : element.isSelected
        }))
      }))
    );
  };

  const selectedFilters = tempFilterSections.flatMap(section => section.elements.filter(element => element.isSelected));

  return (
    <div>
      <div className="px-6 tablet:px-8 pt-6 tablet:pt-8">
        <FilterTabs
          title={t('browse:filters.venuePricing.title')}
          tabs={tempVenuePricingTabs}
          onSelectTab={tab => {
            setTempVenuePricingTabs(
              tempVenuePricingTabs.map(t => ({ ...t, isSelected: t.translation === tab.translation }))
            );
          }}
        />
      </div>
      <div className="px-6 tablet:px-8 py-6">
        <FilterTabs
          title={t('browse:filters.length.title')}
          tabs={tempLengthTabs}
          onSelectTab={tab => {
            setTempLengthTabs(tempLengthTabs.map(t => ({ ...t, isSelected: t.translation === tab.translation })));
          }}
        />
      </div>
      <div className="px-6 tablet:px-8 pt-3 pb-6">
        <PriceRange />
      </div>
      {!isMobile && <Separator type="horizontal" />}

      <SpecificKeywordsBox
        onSelectOption={name => {
          setFilterKeyword('');
          updateFilterElementSelection(name, true);
        }}
      />

      {selectedFilters.length > 0 && (
        <AppliedFilters
          selectedFilters={selectedFilters}
          onRemove={name => updateFilterElementSelection(name, false)}
        />
      )}

      {!isMobile && <Separator type="horizontal" />}

      {tempFilterSections.map(section => (
        <FilterSection key={section.name} section={section} updateSelection={updateFilterElementSelection} />
      ))}
    </div>
  );
};
