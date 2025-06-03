import React from 'react';

const InfoLabelAndValue = ({ label, value }: { label: string; value: string | number }) => {
  return (
    <div>
      <div className="mb-1 text-body-xs font-medium text-placeholder ">{label}</div>
      <div className="text-body-sm text-strong max-w-[380px] ">{value}</div>
    </div>
  );
};

export default InfoLabelAndValue;
