import Image from 'next/image';
import React from 'react';
import { Button } from '@/app/[locale]/(shared)/components/Button';

export const EmptyStateBookedSpaces = () => {
  return (
    <div className="flex w-full bg-[#F7F9FB] mb-[40px] overflow-hidden min-h-[320px]">
      {/* Left Side */}
      <div className="flex flex-col justify-center flex-1 p-8 min-w-[320px]">
        <h2 className="text-display-sm font-medium text-strong text-[28px] mb-2">No spaces booked yet</h2>
        <p className="font-poppins text-default leading font-normal mb-6">Start exploring and find the perfect venue for your next event.</p>
        <Button className="w-fit" buttonType="primary" label="Browse our spaces" />
      </div>
      {/* Right Side */}
      <div className="relative flex-1 min-w-[320px] w-[655.px] h-[320px]">
        <Image
          src="/images/my-bookings/hero.jpg"
          alt="Beautiful meeting room at Kongens Nytorv"
          fill
          style={{ objectFit: 'cover' }}
          className="rounded-none"
          priority
        />
        <div className="absolute bottom-3 left-0 w-full flex justify-between items-end px-4">
          <span className="text-body-sm text-[#FFFFFFB2] drop-shadow-md">Beautiful meeting room at Kongens Nytorv</span>
          <Button className="w-fit" size='regular' buttonType="primary" label="Book this" />
        </div>
      </div>
    </div>
  );
}; 