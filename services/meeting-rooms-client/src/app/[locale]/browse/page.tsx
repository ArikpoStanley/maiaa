import { MeetingCardsList } from '@/app/[locale]/browse/components/MeetingCardsList';
import { FiltersModal } from '@/app/[locale]/browse/components/FiltersModal';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { searchMeetingRooms } from '@/data/apis/search-meeting-rooms';
import { BrowsePageHeader } from '@/app/[locale]/browse/components/BrowsePageHeader';
import { BrowsePageSubHeader } from '@/app/[locale]/browse/components/BrowsePageSubHeader';
import { NoResults } from '@/app/[locale]/browse/components/NoResults';

interface IProps {
  searchParams: Promise<SearchParams>;
}

async function BrowsePage(props: IProps) {
  const searchParams = await props.searchParams;
  console.log('searchParams', searchParams);
  const data = await searchMeetingRooms(searchParams);

  return (
    <>
      <BrowsePageHeader />
      <div className={'max-w-screen-wide mx-auto px-5'}>
        <BrowsePageSubHeader numberOfResults={data.totalCount} />
        {data.meetingRooms.length > 1 ? <MeetingCardsList meetingRoomsSearchResult={data} /> : <NoResults />}
        <FiltersModal />
      </div>
    </>
  );
}

export default BrowsePage;
