import { MeetingCardsList } from '@/app/[locale]/browse/components/MeetingCardsList';
import { FiltersModal } from '@/app/[locale]/browse/components/FiltersModal';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { searchMeetingRooms } from '@/app/[locale]/browse/loader';

interface IProps {
  searchParams: Promise<SearchParams>;
}

async function BrowsePage(props: IProps) {
  const searchParams = await props.searchParams;

  console.log(searchParams);
  // const results = await searchMeetingRooms(searchParams);
  // const results = [];

  return (
    <>
      <MeetingCardsList meetingRooms={[]} />
      <FiltersModal />
    </>
  );
}

export default BrowsePage;
