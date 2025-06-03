import React from 'react';

const TOTAL_STEPS = [1, 2, 3];

const StepIndicator = ({ bookingStep }: { bookingStep: number }) => {
  return (
    <div className="flex items-center gap-2 z-10">
      {TOTAL_STEPS.map(step => (
        <span key={step} className={`${bookingStep == step ? 'bg-primary' : 'bg-slate-200'} block w-[32px] h-[4px]`} />
      ))}
    </div>
  );
};

export default StepIndicator;
