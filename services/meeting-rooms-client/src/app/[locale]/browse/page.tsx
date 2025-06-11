'use client';

import { MeetingCardsList } from '@/app/[locale]/browse/components/MeetingCardsList';
import { FiltersModal } from '@/app/[locale]/browse/components/FiltersModal';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { searchMeetingRooms } from '@/data/apis/search-meeting-rooms';
import { BrowsePageHeader } from '@/app/[locale]/browse/components/BrowsePageHeader';
import { NoResults } from '@/app/[locale]/browse/components/NoResults';
import { getPriceDistribution } from '@/data/apis/get-price-distribution';
import { useEffect, useState } from 'react';
import Loading from './loading';

interface IProps {
  searchParams: Promise<SearchParams>;
}

function BrowsePage(props: IProps) {
  // const searchParams = await props.searchParams;
  // const data = await searchMeetingRooms(searchParams);
  // const priceDistribution = await getPriceDistribution();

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
    <>
      <BrowsePageHeader numberOfResults={data.totalCount} />
      <div className={'max-w-screen-wide mx-auto px-5'}>
        {data.meetingRooms.length > 0 ? (
          <MeetingCardsList meetingRoomsSearchResult={data} priceDistribution={priceDistribution} />
        ) : (
          <NoResults />
        )}
        <FiltersModal />
      </div>
    </>
  );
}

export default BrowsePage;
