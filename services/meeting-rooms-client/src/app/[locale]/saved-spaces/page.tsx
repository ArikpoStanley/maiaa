'use client';

import React, { useEffect, useState } from 'react';
import SavedSpacesPageHeader from './components/SavedSpacesPageHeader';
import Loading from '../browse/loading';
import { SavedSpacesList } from './components/SavedSpacesList';
import Footer from '../(shared)/components/Footer';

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
    <div>
      <SavedSpacesPageHeader />

      <div className={'max-w-[1311px] mx-auto px-5 desktop:px-0'}>
        {data.meetingRooms.length > 0 ? (
          <SavedSpacesList meetingRoomsSearchResult={data} priceDistribution={priceDistribution} />
        ) : (
          <div>No saved spaces</div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default SavedSpaces;
