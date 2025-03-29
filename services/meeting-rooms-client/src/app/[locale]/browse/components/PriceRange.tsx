import React, { useContext, useEffect, useState, useCallback } from 'react';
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
  ABSOLUTE_MAX,
  NUMBER_OF_BARS_DESKTOP,
  NUMBER_OF_BARS_MOBILE
} from '@/app/[locale]/browse/constants/price-ranges';

export const PriceRange = () => {
  const {
    tempMinimumPrice: minimumPrice,
    tempMaximumPrice: maximumPrice,
    setTempMinimumPrice: setMinimumPrice,
    setTempMaximumPrice: setMaximumPrice,
    priceRange,
    priceDistributionDesktop,
    priceDistributionMobile
  } = useContext(FiltersContext);
  const [tempMinValue, setTempMinValue] = useState(minimumPrice);
  const [tempMaxValue, setTempMaxValue] = useState(maximumPrice);
  const { selectedCurrency } = useContext(LanguageContext);
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  
  // Use this flag to prevent multiple rapid updates
  const [isSliding, setIsSliding] = useState(false);

  // Only update tempMin/tempMax when minimumPrice/maximumPrice change
  // from outside this component
  useEffect(() => {
    if (!isSliding) {
      setTempMinValue(minimumPrice);
      setTempMaxValue(maximumPrice);
    }
  }, [minimumPrice, maximumPrice, isSliding]);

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
    if (valueToSet > tempMaxValue) {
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
    if (valueToSet < tempMinValue) {
      setTempMaxValue(maximumPrice);
      return;
    }
    if (valueToSet > ABSOLUTE_MAX) {
      valueToSet = ABSOLUTE_MAX;
      setTempMaxValue(ABSOLUTE_MAX);
    }
    setMaximumPrice(valueToSet);
  };

  // Use useCallback to memoize these handlers
  const handleSliderChange = useCallback((values: number[] | number) => {
    if (typeof values === 'number') return;
    
    // Set sliding state when change is detected
    if (!isSliding) {
      setIsSliding(true);
    }
    
    let [newMin, newMax] = values;

    if (newMin < ABSOLUTE_MIN) newMin = ABSOLUTE_MIN;
    if (newMax > ABSOLUTE_MAX) newMax = ABSOLUTE_MAX;

    setTempMinValue(newMin);
    setTempMaxValue(newMax);
  }, [isSliding]);

  const handleSliderChangeComplete = useCallback((values: number[] | number) => {
    if (typeof values === 'number') return;
    let [newMin, newMax] = values;

    if (newMin < ABSOLUTE_MIN) newMin = ABSOLUTE_MIN;
    if (newMax > ABSOLUTE_MAX) newMax = ABSOLUTE_MAX;

    // Update the context values only after sliding is complete
    setMinimumPrice(newMin);
    setMaximumPrice(newMax);
    
    // Reset sliding flag after a small delay to prevent immediate re-renders
    setTimeout(() => {
      setIsSliding(false);
    }, 100);
  }, [setMinimumPrice, setMaximumPrice]);

  const getDistribution = useCallback(() => {
    // Use distribution data based on device
    const distribution = isMobile ? priceDistributionMobile : priceDistributionDesktop;
    const numOfBars = isMobile ? NUMBER_OF_BARS_MOBILE : NUMBER_OF_BARS_DESKTOP;

    if (!distribution || !distribution.length) return [];

    // Calculate the step size for each bar
    const stepSize = (ABSOLUTE_MAX - ABSOLUTE_MIN) / numOfBars;

    // Find the maximum count for calculating percentages
    const maxCount = Math.max(...distribution.map(item => item.meeting_room_count), 1);

    return distribution.map((item, index) => {
      const count = item.meeting_room_count;
      const heightPercent = (count / maxCount) * 100;

      // Calculate bar min and max based on index (evenly distributed)
      const barMin = ABSOLUTE_MIN + (index * stepSize);
      const barMax = index === numOfBars - 1 ? ABSOLUTE_MAX : barMin + stepSize;

      // Use local tempMin/tempMax values while sliding for smoother UI updates
      const min = isSliding ? tempMinValue : minimumPrice;
      const max = isSliding ? tempMaxValue : maximumPrice;
      
      const isWithinRange = barMin >= min && barMax <= max;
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
  }, [
    isMobile, 
    priceDistributionMobile, 
    priceDistributionDesktop, 
    minimumPrice, 
    maximumPrice,
    tempMinValue,
    tempMaxValue,
    isSliding
  ]);

  return (
    <div className="w-full">
      <div className="p-3">
        <div className="flex items-end gap-0.5 h-14 w-full">{getDistribution()}</div>

        <Slider
          range
          allowCross={false}
          min={ABSOLUTE_MIN}
          max={ABSOLUTE_MAX}
          value={isSliding ? [tempMinValue, tempMaxValue] : [minimumPrice, maximumPrice]}
          onChange={handleSliderChange}
          onChangeComplete={handleSliderChangeComplete}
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
          id="price-min-input"
          name="price-min-input"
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
          id="price-max-input"
          name="price-max-input"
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
