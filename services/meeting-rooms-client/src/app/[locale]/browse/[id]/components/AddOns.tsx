import { MeetingRoomDetailsCard } from '@/app/[locale]/browse/[id]/components/MeetingRoomDetailsCard';
import { AddOnType } from '@/app/[locale]/browse/types/add-on.type';

interface IProps {
  addOns: AddOnType[];
}

export const AddOns = ({ addOns }: IProps) => {
  return (
    <>
      {addOns.map((addOn, index) => (
        <div key={addOn.name} className={index !== addOns.length - 1 ? 'mb-8' : ''}>
          <MeetingRoomDetailsCard {...addOn} />
        </div>
      ))}
    </>
  );
};
