import { MeetingCardsList } from '@/app/[locale]/browse/components/MeetingCardsList';
import { FiltersModal } from '@/app/[locale]/browse/components/FiltersModal';
import { SearchParams } from '@/app/[locale]/browse/types/search-params';
import { searchMeetingRooms } from '@/data/apis/search-meeting-rooms';
import { BrowsePageHeaders } from '@/app/[locale]/browse/components/BrowsePageHeaders';
import { BrowsePageSubHeader } from '@/app/[locale]/browse/components/BrowsePageSubHeader';
import { NoResults } from '@/app/[locale]/browse/components/NoResults';

interface IProps {
  searchParams: Promise<SearchParams>;
}

async function BrowsePage(props: IProps) {
  const searchParams = await props.searchParams;
  const data = await searchMeetingRooms(searchParams);

  //TODO: Remove once API is fixed
  data.meetingRooms.forEach(meetingRoom => {
    const uniqueNumbers: number[] = [];
    while (uniqueNumbers.length < 3) {
      const num = Math.floor(Math.random() * 6) + 1;
      if (!uniqueNumbers.includes(num)) {
        uniqueNumbers.push(num);
      }
    }

    meetingRoom.gallery.images[0].image = `/images/meeting-rooms/meeting-room-${uniqueNumbers[0]}.webp`;
    meetingRoom.gallery.images[1].image = `/images/meeting-rooms/meeting-room-${uniqueNumbers[1]}.webp`;
    meetingRoom.gallery.images[2].image = `/images/meeting-rooms/meeting-room-${uniqueNumbers[2]}.webp`;
  });

  return (
    <>
      <BrowsePageHeaders />
      <div className={'max-w-screen-wide mx-auto px-5 pt-20'}>
        <BrowsePageSubHeader numberOfResults={10} />
        {data.meetingRooms.length > 1 ? <MeetingCardsList meetingRoomsSearchResult={data} /> : <NoResults />}
        <FiltersModal />
      </div>
    </>
  );
}

export default BrowsePage;
