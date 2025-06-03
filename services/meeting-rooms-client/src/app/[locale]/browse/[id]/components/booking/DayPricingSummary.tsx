import React from 'react';

interface DayPricingSummaryProps {
  day: number;
  venue: {
    type: string;
    cost: string;
  };
  experiences?: {
    experienceName: string;
    frequency: number;
    cost: string;
  }[];
  addOns?: {
    addOnName: string;
    frequency: number;
    cost: string;
  }[];
  totalDays: number
  index: number
}

const DayPricingSummary = ({ venue, experiences, addOns, day, totalDays, index }: DayPricingSummaryProps) => {
  return (
    <div className='pt-6'>
      <h6 className="text-body-md font-semibold text-strong mb-2 ">Day {day}</h6>

      <div className="mb-4">
        <div className="uppercase text-strong mb-1 text-body-xs font-semibold ">venue</div>

        <div className="flex justify-between text-body-sm text-strong">
          <div>{venue.type}</div>

          <div className="text-right">{venue.cost}</div>
        </div>
      </div>

      {experiences && (
        <div className="mb-4">
          <div className="uppercase text-strong mb-1 text-body-xs font-semibold ">experiences</div>

          {experiences.map(experience => (
            <div key={experience.experienceName} className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
              <div className='max-w-xs'>
                {experience.experienceName} (x{experience.frequency})
              </div>

              <div className="text-right">{experience.cost}</div>
            </div>
          ))}
        </div>
      )}

      {addOns && (
        <div className="mb-4">
          <div className="uppercase text-strong mb-1 text-body-xs font-semibold ">add-ons</div>

          {addOns.map(addOn => (
            <div key={addOn.addOnName} className="flex justify-between text-body-sm mb-2 last:mb-0 text-strong">
              <div className='max-w-xs'>
                {addOn.addOnName} (x{addOn.frequency})
              </div>

              <div className="text-right">{addOn.cost}</div>
            </div>
          ))}
        </div>
      )}

      <div className={`${totalDays === index+1 ? 'mt-2' : 'mt-8'} h-px bg-nebula-100 `} />
    </div>
  );
};

export default DayPricingSummary;
