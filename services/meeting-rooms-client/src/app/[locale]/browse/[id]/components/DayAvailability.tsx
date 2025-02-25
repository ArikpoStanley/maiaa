interface IProps {
  day: string;
  openingHours: string;
  closingHours: string;
}

export const DayAvailability = ({ day, openingHours, closingHours }: IProps) => {
  return (
    <>
      <div className="flex items-center justify-between text-body-sm text-default">
        <p>{day}</p>
        <p>
          {openingHours} - {closingHours}
        </p>
      </div>
    </>
  );
};
