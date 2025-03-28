import React, { useContext, useEffect, useState } from 'react';
import { RegularInput } from '@/app/[locale]/(shared)/components/RegularInput';
import { FiltersContext } from '@/app/[locale]/(shared)/providers/FiltersProvider';
import { LanguageContext } from '@/app/[locale]/(shared)/providers/LanguageProvider';
import { useTranslation } from 'react-i18next';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import '@/app/[locale]/(shared)/styles/slider.css';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';
import {
  ABSOLUTE_MIN,
  DISTRIBUTION_DATA_DESKTOP,
  DISTRIBUTION_DATA_MOBILE
} from '@/app/[locale]/browse/constants/price-ranges';

export const PriceRange = () => {
  const {
    tempMinimumPrice: minimumPrice,
    tempMaximumPrice: maximumPrice,
    setTempMinimumPrice: setMinimumPrice,
    setTempMaximumPrice: setMaximumPrice,
    priceRange
  } = useContext(FiltersContext);
  const [tempMinValue, setTempMinValue] = useState(minimumPrice);
  const [tempMaxValue, setTempMaxValue] = useState(maximumPrice);
  const { selectedCurrency } = useContext(LanguageContext);
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  useEffect(() => {
    setTempMinValue(minimumPrice);
    setTempMaxValue(maximumPrice);
  }, [minimumPrice, maximumPrice]);

  const placeholderSuffix = t(`common:nav.${selectedCurrency}Value`);

  const onMinTempValueChange = (value: number) => {
    if (isNaN(value) || value.toString().length > 5) {
      return;
    }
    if (value === 0 && value.toString() === '0') {
      setTempMinValue(value);
      return;
    }
    setTempMinValue(value);
  };

  const onMaxTempValueChange = (value: number) => {
    if (isNaN(value) || value.toString().length > 5) {
      return;
    }
    if (value === 0 && value.toString() === '0') {
      setTempMaxValue(value);
      return;
    }
    setTempMaxValue(value);
  };

  const setMinimumValue = () => {
    let valueToSet = tempMinValue;
    if (valueToSet > maximumPrice) {
      setTempMinValue(minimumPrice);
      return;
    }
    if (valueToSet < ABSOLUTE_MIN) {
      valueToSet = ABSOLUTE_MIN;
      setTempMinValue(ABSOLUTE_MIN);
    }
    setMinimumPrice(valueToSet);
  };

  const setMaximumValue = () => {
    let valueToSet = tempMaxValue;
    if (valueToSet < minimumPrice) {
      setTempMaxValue(maximumPrice);
      return;
    }
    if (valueToSet > priceRange.max) {
      valueToSet = priceRange.max;
      setTempMaxValue(priceRange.max);
    }
    setMaximumPrice(valueToSet);
  };

  const handleSliderChange = (values: number[] | number) => {
    if (typeof values === 'number') return;
    let [newMin, newMax] = values;

    if (newMin < ABSOLUTE_MIN) newMin = ABSOLUTE_MIN;
    if (newMax > priceRange.max) newMax = priceRange.max;

    setMinimumPrice(newMin);
    setTempMinValue(newMin);
    setMaximumPrice(newMax);
    setTempMaxValue(newMax);
  };

  const getDistribution = () => {
    const distribution = isMobile ? DISTRIBUTION_DATA_MOBILE : DISTRIBUTION_DATA_DESKTOP;
    
    return distribution.map((count, index) => {
      const maxCount = Math.max(...distribution, 1);
      const heightPercent = (count / maxCount) * 100;

      const barMin = ABSOLUTE_MIN + (index / distribution.length) * (priceRange.max - ABSOLUTE_MIN);
      const barMax =
        index === distribution.length - 1
          ? priceRange.max
          : barMin + (1 / distribution.length) * (priceRange.max - ABSOLUTE_MIN);

      const isWithinRange = barMin >= minimumPrice && barMax <= maximumPrice;
      const barColor = isWithinRange ? 'bg-nebula' : 'bg-slate-200';

      return (
        <div
          key={index}
          className={`flex-1 ${barColor}`}
          style={{
            height: `${heightPercent}%`
          }}
        ></div>
      );
    });
  };

  return (
    <div className="w-full">
      <div className="p-3">
        <div className="flex items-end gap-0.5 h-14 w-full">{getDistribution()}</div>

        <Slider
          range
          allowCross={false}
          min={ABSOLUTE_MIN}
          max={priceRange.max}
          value={[minimumPrice, maximumPrice]}
          onChange={handleSliderChange}
          styles={{
            track: {
              backgroundColor: '#E2E8F0',
              height: isMobile ? '1px' : '2px'
            },
            rail: {
              height: isMobile ? '1px' : '2px'
            },
            handle: {
              border: '1px solid #E2E8F0',
              backgroundColor: 'white',
              opacity: 1,
              height: 32,
              width: 32,
              marginTop: -14
            }
          }}
        />
      </div>

      <div className="flex justify-between mt-6">
        <RegularInput
          label={t('browse:filters.minimum')}
          type="tel"
          prefix={placeholderSuffix}
          customLabelClasses="text-label-sm"
          customClasses="w-[120px]"
          value={tempMinValue}
          onBlur={setMinimumValue}
          onChange={event => onMinTempValueChange(Number(event.target.value))}
        />

        <RegularInput
          label={t('browse:filters.maximum')}
          type="tel"
          prefix={placeholderSuffix}
          customLabelClasses="text-label-sm"
          customClasses="w-[120px]"
          value={tempMaxValue}
          onBlur={setMaximumValue}
          onChange={event => onMaxTempValueChange(Number(event.target.value))}
        />
      </div>
    </div>
  );
};
