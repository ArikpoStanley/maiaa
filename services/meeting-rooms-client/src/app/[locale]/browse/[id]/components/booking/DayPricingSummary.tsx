import React from 'react';
import { useTranslation } from 'react-i18next';

interface DayPricingSummaryProps {
  day: number;
  venue: {
    type: string;
    cost: number;
  };
  experiences?: {
    experienceName: string;
    frequency: number;
    cost: number;
  }[];
  addOns?: {
    addOnName: string;
    frequency: number;
    cost: number;
  }[];
  totalDays: number;
  index: number;
  vatPercentage?: number;
  isBelowMininimumCharge?: boolean;
}

const DayPricingSummary = ({
  venue,
  experiences = [],
  addOns = [],
  day,
  totalDays,
  index,
  vatPercentage = 0,
  isBelowMininimumCharge = false
}: DayPricingSummaryProps) => {
  const { t } = useTranslation();

  const formatCurrency = (value: number) => {
    return `${Math.round(value).toLocaleString('de-DE')} DKK`;
  };

  const daySubtotal =
    venue.cost +
    experiences.reduce((acc, exp) => acc + exp.cost, 0) +
    addOns.reduce((acc, addOn) => acc + addOn.cost, 0);

  return (
    <div className="pt-6">
      {totalDays > 1 && (
        <h6 className="text-body-md font-semibold text-strong mb-2 ">
          {t('browse:booking.Day')} {day}
        </h6>
      )}

      <div className="">
        <div className="uppercase text-strong mb-1 text-body-xs font-semibold ">{t('browse:booking.venue')}</div>

        <div>
          <div className="flex justify-between text-body-sm text-strong">
            <div>{venue.type}</div>

            <div className="text-right">{formatCurrency(venue.cost)}</div>
          </div>
          {isBelowMininimumCharge && (
            <div className="text-default text-body-xs mt-1">{t('browse:booking.minimumChargeApplied')}</div>
          )}
        </div>
      </div>

      {experiences && experiences.length > 0 && (
        <div className="pt-4">
          <div className="uppercase text-strong mb-1 text-body-xs font-semibold ">
            {t('browse:booking.experiences')}
          </div>

          <div className="space-y-2">
            {experiences.map(experience => (
              <div key={experience.experienceName} className="flex justify-between text-body-sm text-strong">
                <div className="max-w-xs">
                  {experience.experienceName} (x{experience.frequency})
                </div>

                <div className="text-right">{formatCurrency(experience.cost)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {addOns && addOns.length > 0 && (
        <div className="pt-4">
          <div className="uppercase text-strong mb-1 text-body-xs font-semibold ">{t('browse:booking.addOns')}</div>

          <div className="space-y-2">
            {addOns.map(addOn => (
              <div key={addOn.addOnName} className="flex justify-between text-body-sm text-strong">
                <div className="max-w-xs">
                  {addOn.addOnName} (x{addOn.frequency})
                </div>

                <div className="text-right">{formatCurrency(addOn.cost)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {totalDays > 1 && (
        <>
          <div className={`my-3 h-px bg-nebula-100 `} />

          <div className="flex justify-between text-body-sm font-medium text-strong">
            <div>
              {t('browse:booking.Day')} {day} {t('browse:booking.subtotal')}
            </div>

            <div>{formatCurrency(daySubtotal)}</div>
          </div>
        </>
      )}
    </div>
  );
};

export default DayPricingSummary;
