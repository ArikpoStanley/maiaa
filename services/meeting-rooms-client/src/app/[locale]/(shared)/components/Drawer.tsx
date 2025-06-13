'use client';

import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';

import { useContext, useState } from 'react';
import { BookingContext } from '@/app/[locale]/(shared)/providers/BookingProvider';
import { Button } from './Button';
import { ArrowRightIcon } from '../icons/ArrowRightIcon';
import { useTranslation } from 'react-i18next';
import StepIndicator from '../../browse/[id]/components/booking/StepIndicator';
import BookingStepOne from '../../browse/[id]/components/booking/BookingStepOne';
import BookingAddOns from '../../browse/[id]/components/booking/BookingAddOns';
import BookingReview from '../../browse/[id]/components/booking/BookingReview';
import { useIsMobile } from '../hooks/useIsMobile';
import PricingSummaryMobile from '../../browse/[id]/components/booking/mobile/PricingSummaryMobile';
import BookingMobileHeader from '../../browse/[id]/components/booking/mobile/BookingMobileHeader';
import BookingMobileFooter from '../../browse/[id]/components/booking/mobile/BookingMobileFooter';
import { AltButton } from './AltButton';
import CloseButton from './CloseButton';
import SuccessfulBookingRequest from '../../browse/[id]/components/booking/SuccessfulBookingRequest';

export const Drawer = () => {
  const { isBookingModalOpen, setIsBookingModalOpen } = useContext(BookingContext);
  const [bookingFormStep, setBookingFormStep] = useState<number>(1);
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const submitForm = () => {
    setBookingFormStep(bookingFormStep + 1);
  };

  const closeModal = () => setIsBookingModalOpen(false);

  return (
    <Dialog open={isBookingModalOpen} onClose={closeModal} className="relative z-[99]">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-[closed]:opacity-0"
      />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex pl-10">
            <DialogPanel
              transition
              className="pointer-events-auto w-screen max-w-[946px] transform transition duration-500 ease-in-out data-[closed]:translate-x-full sm:duration-700"
            >
              {bookingFormStep === 3 ? (
                <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl relative">
                  {isMobile ? (
                    <BookingMobileHeader closeModal={closeModal} bookingFormStep={bookingFormStep} />
                  ) : (
                    <div className=" px-4 sm:px-6  absolute inset-x-0 pt-10 ">
                      <div className="flex justify-between items-center mb-[46px] ">
                        <div className="hidden tablet:block ">
                          <CloseButton onClick={closeModal} />
                        </div>
                        <h5 className="font-semibold text-[20px] text-strong leading-[24px] tablet:hidden ">
                          {t('browse:booking.reviewAndConfirm')}
                        </h5>

                        <StepIndicator bookingStep={bookingFormStep} />
                      </div>
                    </div>
                  )}
                  <BookingReview />

                  <div className="fixed bottom-0 z-30 inset-x-0">
                    {isMobile && (
                      <div className="">
                        <PricingSummaryMobile />
                      </div>
                    )}
                    {isMobile ? (
                      <BookingMobileFooter closeModal={closeModal} submitForm={submitForm} />
                    ) : (
                      <div className="py-4 pl-6 pr-4 border-t h-[72px] tablet:h-[80px] bg-white">
                        <div className="flex justify-between  items-center gap-4">
                          <Button
                            className=" tablet:flex !h-[40px] tablet:!h-[48px]"
                            onClick={() => setBookingFormStep(2)}
                            label={t('browse:booking.goBack')}
                            buttonType="secondary"
                          />
                          <AltButton
                            onClick={submitForm}
                            buttonType="primary"
                            className='!h-[40px] tablet:!h-[48px]'
                            label={t('browse:details.sendRequest')}
                            iconSuffix
                            isLoading={false}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : bookingFormStep === 4 ? (
                <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl relative">
                  <div className=" px-4 sm:px-6 absolute inset-x-0 pt-10">
                    <div className="flex justify-between items-center mb-[46px] ">
                      <div className="hidden tablet:block ">
                        <CloseButton onClick={closeModal} />
                      </div>

                      <div />
                    </div>
                  </div>

                  <div className="px-6 tablet:px-[80px]  pb-24 tablet:pt-[106px] ">
                    <h5 className="font-semibold text-[20px] mb-4 text-strong leading-[24px] hidden tablet:block ">
                      {t('browse:booking.requestSent')}
                    </h5>

                    <SuccessfulBookingRequest />

                    <div className="py-4 pl-6 pr-4 border-t h-[72px] tablet:h-[80px] fixed bottom-0 z-30 inset-x-0 bg-white">
                    <div className="flex justify-between  items-center gap-4">
                      <Button
                        className=" tablet:flex !h-[40px] tablet:!h-[48px]"
                        onClick={closeModal}
                        label={t('browse:booking.backToSpace')}
                        buttonType="secondary"
                      />
                      <AltButton
                        buttonType="primary"
                        className=" !h-[40px] tablet:!h-[48px]"
                        label={t('browse:booking.viewMyBookings')}
                        iconSuffix
                        isLoading={false}
                      />
                    </div>
                  </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col overflow-y-auto bg-white shadow-xl relative">
                  {isMobile ? (
                    <BookingMobileHeader closeModal={closeModal} bookingFormStep={bookingFormStep} />
                  ) : (
                    <div className=" px-4 sm:px-6 absolute inset-x-0 pt-10">
                      <div className="flex justify-between items-center mb-[46px] ">
                        <div className="hidden tablet:block ">
                          <CloseButton onClick={closeModal} />
                        </div>
                        <h5 className="font-semibold text-[20px] text-strong leading-[24px] tablet:hidden ">
                          {bookingFormStep == 1
                            ? t('browse:booking.planYourBooking')
                            : bookingFormStep == 2
                              ? t('browse:booking.addExtras')
                              : null}
                        </h5>

                        <StepIndicator bookingStep={bookingFormStep} />
                      </div>
                    </div>
                  )}

                  <div className="px-6 tablet:px-[80px] space-y-8 pb-24 pt-[70px] tablet:pt-[106px] ">
                    <h5 className="font-semibold text-[20px] text-strong leading-[24px] hidden tablet:block ">
                      {bookingFormStep == 1
                        ? t('browse:booking.planYourBooking')
                        : bookingFormStep == 2
                          ? t('browse:booking.addExtras')
                          : ''}
                    </h5>

                    {bookingFormStep == 1 ? <BookingStepOne /> : bookingFormStep == 2 ? <BookingAddOns /> : null}
                  </div>

                  <div className="py-4 pl-6 pr-4 border-t h-[72px] tablet:h-[80px] fixed bottom-0 z-30 inset-x-0 bg-white">
                    <div className="flex justify-between  items-center gap-4">
                      <Button
                        className=" tablet:flex !h-[40px] tablet:!h-[48px] "
                        onClick={closeModal}
                        label={t('browse:booking.cancelRequest')}
                        buttonType="secondary"
                      />
                      <AltButton
                        onClick={submitForm}
                        buttonType="primary"
                        className="!w-[103px] !h-[40px] tablet:!h-[48px]"
                        label={t('browse:booking.next')}
                        icon={<ArrowRightIcon className=" ml-2 size-4" strokeWidth={2} />}
                        iconSuffix
                        isLoading={false}
                      />
                    </div>
                  </div>
                </div>
              )}
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
