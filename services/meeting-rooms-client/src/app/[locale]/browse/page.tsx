import { MeetingCardsList } from '@/app/[locale]/browse/components/MeetingCardsList';
import { FiltersModal } from '@/app/[locale]/browse/components/FiltersModal';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { searchMeetingRooms } from '@/data/apis/search-meeting-rooms';
import { BrowsePageHeader } from '@/app/[locale]/browse/components/BrowsePageHeader';
import { BrowsePageSubHeader } from '@/app/[locale]/browse/components/BrowsePageSubHeader';
import { NoResults } from '@/app/[locale]/browse/components/NoResults';
import { getPriceDistribution } from '@/data/apis/get-price-distribution';

interface IProps {
  searchParams: Promise<SearchParams>;
}

async function BrowsePage(props: IProps) {
  const searchParams = await props.searchParams;
  const data = await searchMeetingRooms(searchParams);
  const priceDistribution = await getPriceDistribution();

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
