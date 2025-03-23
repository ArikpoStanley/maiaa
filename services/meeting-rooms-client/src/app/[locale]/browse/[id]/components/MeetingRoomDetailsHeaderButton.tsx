import { ButtonHTMLAttributes } from 'react';

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  className?: string;
  onClick: () => void;
}

export const MeetingRoomDetailsHeaderButton = ({ label, onClick, className }: IProps) => {
  return (
    <button
      className={`text-default py-2.5 px-4 focus-visible:outline-nebula-400 text-label-sm font-medium hover:text-strong active:text-default hover:font-semibold ${className}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};
