import { MeetingRoomDetailsCard } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsCard';
import { AddOnType } from '@/app/[locale]/browse/types/add-on.type';
import { ShowMore } from '../../components/ShowMore';

interface IProps {
  addOns: AddOnType[];
}

export const AddOns = ({ addOns }: IProps) => {
  return (
    <ShowMore
      elements={addOns.map((addOn, index) => (
        <MeetingRoomDetailsCard {...addOn} key={index} />
      ))}
      showAllText="browse:details.showAllAddOns"
      showLessText="browse:details.showLessAddOns"
    />
  );
};
