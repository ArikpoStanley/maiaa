import { IconButton } from '@/app/[locale]/(shared)/components/IconButton';
import { CloseIcon } from '@/app/[locale]/(shared)/icons/CloseIcon';
import { MenuIcon } from '@/app/[locale]/(shared)/icons/MenuIcon';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DetailsAndPricingSummary from '../desktop/DetailsAndPricingSummary';
import { useIsMobile } from '@/app/[locale]/(shared)/hooks/useIsMobile';

const PricingSummaryMobile = () => {
  const { t } = useTranslation();

  const [showFullSummary, setShowFullSummary] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className='max-h-[calc(100vh-136px)] overflow-y-auto scrollbar-hide rounded-t-xl bg-[#f8fafc] py-2 px-6'>
      <div className="flex justify-between items-center ">
        <h5 className="font-semibold text-body-md text-strong">{t('browse:booking.pricingSummary')}</h5>

        <div>
          <IconButton
            className=""
            icon={showFullSummary ? <CloseIcon /> : <MenuIcon />}
            size="regular"
            buttonType="secondary"
            onClick={() => setShowFullSummary(!showFullSummary)}
          />
        </div>
      </div>

      <div className="">
        {showFullSummary && <DetailsAndPricingSummary isMobile={isMobile} />}
      </div>
    </div>
  );
};

export default PricingSummaryMobile;
