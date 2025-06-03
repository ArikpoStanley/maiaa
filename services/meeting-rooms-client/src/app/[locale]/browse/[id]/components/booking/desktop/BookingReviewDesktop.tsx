import React from 'react';
import { useTranslation } from 'react-i18next';
import DetailsAndPricingSummary from './DetailsAndPricingSummary';
import ReviewAndConfirmDesktop from './ReviewAndConfirmDesktop';

const BookingReviewDesktop = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="grid tablet:grid-cols-2 gap-6">
        <div className=" pt-[70px] tablet:pt-[106px] px-6 tablet:pr-0  tablet:pl-20 pb-44">
          <ReviewAndConfirmDesktop />
        </div>
        <div className=" bg-[#f8fafc] hidden tablet:block">
          <div className="z-[10] pl-6 pt-[106px] pr-6 ">
            <DetailsAndPricingSummary />
          </div>

          {/* <div className="absolute z-0 h-full flex-grow inset-y-0 right-0 bg-[#f8fafc] w-1/2"></div> */}
        </div>
      </div>
    </div>
  );
};

export default BookingReviewDesktop;
