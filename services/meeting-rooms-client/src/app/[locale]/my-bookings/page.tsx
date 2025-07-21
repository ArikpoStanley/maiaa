'use client';

import React, { useEffect, useState } from 'react';
import SavedSpacesPageHeader from './components/MyBookingsPageHeader';
import Loading from '../browse/loading';
import { MyBookingsList } from './components/MyBookingsList';
import Footer from '../(shared)/components/Footer';
import { EmptyStateBookedSpaces } from './components/EmptyStateBookedSpaces';
import { EmptyStateBookedSpacesMobile } from './components/EmptyStateBookedSpacesMobile';

const SavedSpaces = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://mock-api.maiaa.app/meetingRooms')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        setRooms(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setError(err);
        setLoading(false);
      });
  }, []);
  if (loading)
    return (
      <div>
        <Loading />
      </div>
    );
  if (error) return <div>Error loading rooms</div>;

  const priceDistribution = [{ meeting_room_count: 100, price_bucket: '113-200' }];

  const priceRange = { min: 0, max: 10000 };

  const data = {
    meetingRooms: rooms,
    priceDistribution: priceDistribution,
    totalCount: 43,
    priceRange,
    pagination: { pageNumber: 1, pageSize: 10, hasNext: true }
  };

  return (
    <div className=''>
      <SavedSpacesPageHeader />
      <div className='mx-auto flex max-w-[1311px] flex-col'>
      

      <div className="block xl:hidden px-5">
              <EmptyStateBookedSpacesMobile />
            </div>
            <div className="hidden xl:block">
              <EmptyStateBookedSpaces />
            </div>

            <div className="w-full border-b border-[#E5E7EB] mb-10 " />

            <div className='px-5 xl:px-0'>
              <p className='text-default text-strong text-[20px] leading-24px'>Inspiration starts here</p>
              <p className="font-poppins text-default leading mb-6 md:text-[16px] text-[14px]">Discover handpicked venues across the city—designed to inspire collaboration, creativity, and connection.</p>
            </div>

      <div className={'max-w-[1311px] mx-auto px-5 desktop:px-0'}>
        {data.meetingRooms.length > 0 ? (
          <MyBookingsList meetingRoomsSearchResult={data} priceDistribution={priceDistribution} />
        ) : (
          <div>No saved spaces</div>
        )}
      </div>

      <Footer />
    </div>
    </div>
  );
};

export default SavedSpaces;
