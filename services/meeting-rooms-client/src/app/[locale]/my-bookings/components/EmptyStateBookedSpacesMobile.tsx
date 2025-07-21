import Image from 'next/image';
import React from 'react';
import { Button } from '@/app/[locale]/(shared)/components/Button';

export const EmptyStateBookedSpacesMobile = () => {
  return (
    <div className="flex flex-col w-full bg-[#F7F9FB] mb-[40px] overflow-hidden">
      {/* Top Section */}
      <div className="flex flex-col justify-center flex-1 p-6 ">
        <h2 className="text-display-sm font-medium text-strong text-[20px] mb-2">No spaces booked yet</h2>
        <p className="font-poppins text-default text-[14px] leading mb-6">Start exploring and find the perfect venue for your next event.</p>
        <Button className="w-full" buttonType="primary" label="Browse our spaces" />
      </div>
      {/* Image Section */}
      <div className="relative w-full h-[506px]">
        <Image
          src="/images/my-bookings/hero.jpg"
          alt="Beautiful meeting room at Kongens Nytorv"
          fill
          style={{ objectFit: 'cover' }}
          className="rounded-none"
          priority
        />
        <div className="absolute bottom-3 left-0 w-full flex justify-end items-end px-4">
          <Button className="w-fit" buttonType="primary" label="Book this" />
        </div>
      </div>
    </div>
  );
}; 