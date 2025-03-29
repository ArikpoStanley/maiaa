'use client';

import { MeetingRoomCard } from '@/app/[locale]/browse/components/MeetingRoomCard';
import { Button } from '@/app/[locale]/(shared)/components/Button';
import { useTranslation } from 'react-i18next';
import { MeetingRoomSearchResult } from '@/data/schemas/meeting-room-search-result';
import { useContext, useEffect } from 'react';
import { BrowsePageContext } from '../../(shared)/providers/BrowsePageProvider';
import { getMeetingRooms } from '../actions';
import { useSearchParams } from 'next/navigation';
import { getSearchParamsFromQuery } from '../../(shared)/utils/get-search-params-from-query';
import { FiltersContext } from '../../(shared)/providers/FiltersProvider';
import { PriceDistribution } from '@/data/schemas/price-distribution';

interface IProps {
  meetingRoomsSearchResult: MeetingRoomSearchResult;
  priceDistribution: PriceDistribution[];
}

export const MeetingCardsList = ({ meetingRoomsSearchResult, priceDistribution }: IProps) => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const { meetingRooms, pagination, setMeetingRooms, setPagination } = useContext(BrowsePageContext);
  const { setPriceRange, handlePriceDistributionChange, setTotalResultsPerCurrentFilters } = useContext(FiltersContext);

  useEffect(() => {
    setMeetingRooms(meetingRoomsSearchResult.meetingRooms);
    setPriceRange(meetingRoomsSearchResult.priceRange);
    handlePriceDistributionChange(priceDistribution);
    setTotalResultsPerCurrentFilters(meetingRoomsSearchResult.totalCount);
    setPagination(meetingRoomsSearchResult.pagination);
  }, [meetingRoomsSearchResult]);

  const onLoadMore = async () => {
    const newPageNumber = pagination.pageNumber + 1;
    const newSearchParams = { ...getSearchParamsFromQuery(searchParams), pageNumber: newPageNumber };
    const newMeetingRoomsSearchResult = await getMeetingRooms(newSearchParams);
    setMeetingRooms([...meetingRooms, ...newMeetingRoomsSearchResult.meetingRooms]);
    setPagination(newMeetingRoomsSearchResult.pagination);
  };

  return (
    <>
      <div className="z-10 pb-20 grid grid-cols-1 gap-y-12 tablet:grid-cols-2 tablet:gap-x-12 tablet:gap-y-20 desktop:grid-cols-3">
        {meetingRooms.map(meetingRoom => (
          <MeetingRoomCard meetingRoom={meetingRoom} key={meetingRoom.id} />
        ))}
      </div>
      {pagination.hasNext && (
        <div className="flex justify-center mb-28">
          <Button onClick={onLoadMore} label={t('browse:loadMore')} buttonType="secondary" />
        </div>
      )}
    </>
  );
};
