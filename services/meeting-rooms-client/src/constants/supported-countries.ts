export interface Country {
  label: string;
  value: string;
  min: number;
  max: number;
}

export const COUNTRIES = [
  { label: 'DK', value: '+45', min: 8, max: 8 },
  { label: 'AL', value: '+355', min: 8, max: 8 },
  { label: 'AD', value: '+376', min: 6, max: 6 },
  { label: 'AT', value: '+43', min: 4, max: 14 },
  { label: 'BE', value: '+32', min: 8, max: 8 },
  { label: 'BG', value: '+359', min: 7, max: 10 },
  { label: 'HR', value: '+385', min: 7, max: 15 },
  { label: 'CY', value: '+357', min: 8, max: 8 },
  { label: 'CZ', value: '+420', min: 9, max: 9 },
  { label: 'EE', value: '+372', min: 7, max: 7 },
  { label: 'FI', value: '+358', min: 5, max: 13 },
  { label: 'FR', value: '+33', min: 9, max: 9 },
  { label: 'DE', value: '+49', min: 10, max: 11 },
  { label: 'GB', value: '+44', min: 10, max: 10 },
  { label: 'GR', value: '+30', min: 10, max: 10 },
  { label: 'HU', value: '+36', min: 8, max: 8 },
  { label: 'IS', value: '+354', min: 7, max: 7 },
  { label: 'IE', value: '+353', min: 7, max: 10 },
  { label: 'IT', value: '+39', min: 10, max: 15 },
  { label: 'LV', value: '+371', min: 8, max: 8 },
  { label: 'LT', value: '+370', min: 8, max: 8 },
  { label: 'LU', value: '+352', min: 6, max: 9 },
  { label: 'MT', value: '+356', min: 8, max: 8 },
  { label: 'MD', value: '+373', min: 8, max: 8 },
  { label: 'MC', value: '+377', min: 8, max: 8 },
  { label: 'ME', value: '+382', min: 8, max: 8 },
  { label: 'NL', value: '+31', min: 9, max: 9 },
  { label: 'NO', value: '+47', min: 8, max: 8 },
  { label: 'PL', value: '+48', min: 9, max: 9 },
  { label: 'PT', value: '+351', min: 9, max: 9 },
  { label: 'RO', value: '+40', min: 10, max: 10 },
  { label: 'RU', value: '+7', min: 10, max: 10 },
  { label: 'RS', value: '+381', min: 6, max: 10 },
  { label: 'SK', value: '+421', min: 9, max: 9 },
  { label: 'SI', value: '+386', min: 7, max: 7 },
  { label: 'ES', value: '+34', min: 9, max: 9 },
  { label: 'SE', value: '+46', min: 10, max: 10 },
  { label: 'CH', value: '+41', min: 9, max: 12 },
  { label: 'UA', value: '+380', min: 9, max: 9 },
  { label: 'US', value: '+1', min: 10, max: 10 },
  { label: 'XK', value: '+383', min: 8, max: 8 },
];


export const DEFAULT_COUNTRY: Country = COUNTRIES.find(country => country.value === '+45') ?? COUNTRIES[0];
