import { Avatar } from '@/app/[locale]/(shared)/components/Avatar';
import React from 'react';
import { useTranslation } from 'react-i18next';

const SuccessfulBookingRequest = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h5 className="font-semibold text-[20px] mt-6 mb-2 text-strong leading-[24px] tablet:hidden">
        {t('browse:booking.requestSent')}
      </h5>

      <p className="text-default mb-6 tablet:mb-8 text-body-sm">
        We’ve notified the host — they’ll review your request and get back to you shortly. <br /> You’ll receive an
        email as soon as they respond.
      </p>

      <div className="flex flex-col tablet:flex-row gap-4 items-start self-stretch ">
        <div className="h-[228.53px] w-full tablet:w-[157px] tablet:h-[104px] rounded-sm ">
          {/*  eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/background.webp" alt="map" className="w-full rounded-sm h-full object-cover" />
        </div>

        <div className="flex flex-col gap-2 w-full">
          <div className="grow shrink-0 basis-0 flex items-start gap-2 self-stretch">
            <div className="flex flex-col tablet:flex-row justify-between items-start w-full">
              <div>
                <h6 className="text-strong text-body-md font-semibold mb-1 ">Nice meeting room</h6>
                <div className="text-body-sm font-normal text-default ">Vestebro, Copenhagen</div>
              </div>

              <div className="text-strong text-right text-body-md mt-2 tablet:mt-0 font-semibold">2.000,00 DKK</div>
            </div>
          </div>
          <div className="">
            <div className="flex p-2 items-center gap-2 self-stretch w-full bg-slate-50 rounded-full  ">
              <Avatar src="/icons/avatar.svg" className={`cursor-pointer shrink-0`} size="sm" />

              <div className="grow w-full text-body-sm text-strong flex-1">
                {t('browse:booking.hostedBy')} Jane Austin
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="my-6 tablet:my-8 h-px bg-neutral-100" />

      <div>
        <div className="text-body-md font-semibold mb-2">What happens next?</div>

        <div>
          <ul className="list-inside text-default list-disc text-body-sm space-y-1">
            <li className="">The host will respond to your request as soon as possible.</li>
            <li className="">You&apos;ll be informed of any updates or edits to your request.</li>
            <li className="">
              Track your request on your <span className="font-medium text-link">My Bookings</span> page.
            </li>
          </ul>
        </div>
      </div>

      <div className="my-6 tablet:my-8 h-px bg-neutral-100" />

      <p className="text-default  text-body-sm ">
        We believe the best gatherings start with the right space — we&apos;re glad you&apos;re here with us.
      </p>
    </div>
  );
};

export default SuccessfulBookingRequest;
