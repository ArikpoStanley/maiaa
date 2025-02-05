import { MeetingCardsList } from '@/app/[locale]/browse/components/MeetingCardsList';
import { FiltersModal } from '@/app/[locale]/browse/components/FiltersModal';

function BrowsePage() {
  return (
    <>
      <MeetingCardsList />
      <FiltersModal />
    </>
  );
}

export default BrowsePage;
