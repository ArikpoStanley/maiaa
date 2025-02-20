import classNames from 'classnames';
import { COUNTRIES, Country } from '@/app/[locale]/(shared)/constants/supported-countries';
import { ErrorMessage } from '@/app/[locale]/(shared)/components/ErrorMessage';

interface IProps {
  placeholder: string;
  selectedCountry: Country;
  setSelectedCountry: (selectedCountry: Country) => void;
  phoneNumber: string;
  name: string;
  setPhoneNumber: (phoneNumber: string) => void;
  errorMessage?: string;
}

export const PhoneInput = ({
  placeholder,
  selectedCountry,
  setSelectedCountry,
  phoneNumber,
  name,
  setPhoneNumber,
  errorMessage
}: IProps) => {
  const handleCountryChange = (value: string) => {
    const selectedCountry = COUNTRIES.find(country => country.value === value);
    if (selectedCountry) {
      setSelectedCountry(selectedCountry);
    }
  };

  return (
    <>
      <div className="relative flex w-full h-[58px]">
        <div className="absolute top-[10px] bottom-[-4px] h-[40px]">
          <select
            id="country"
            name="country"
            value={selectedCountry.value}
            onChange={e => handleCountryChange(e.target.value)}
            className="h-full border-0 bg-transparent py-0 pl-0 pr-6 text-default focus:ring-0 outline-0"
          >
            {COUNTRIES.map(country => (
              <option key={country.value} value={country.value}>
                {country.label}
              </option>
            ))}
          </select>
        </div>
        <input
          id="phone-number"
          name={name}
          type="tel"
          value={phoneNumber}
          autoComplete="off"
          placeholder={placeholder}
          onChange={e => {
            const value = e.target.value;
            const numericValue = value.replace(/[^0-9]/g, '');
            setPhoneNumber(numericValue);
          }}
          className={classNames(
            'peer w-full focus:bg-transparent text-label-md border-0 border-b outline-none pt-4 pb-3 pr-0 pl-11 text-default placeholder-placeholder focus:ring-0 focus:border-b focus:border-nebula focus:outline-none',
            {
              'border-nebula-200': !errorMessage,
              'border-b-error border-b focus:border-b-error': errorMessage
            }
          )}
        />
      </div>
      {errorMessage && <ErrorMessage msg={errorMessage} />}
    </>
  );
};
