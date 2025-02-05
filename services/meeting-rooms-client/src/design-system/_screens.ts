import { KeyValuePair, ResolvableTo } from 'tailwindcss/types/config';

export const screens: ResolvableTo<KeyValuePair<string, string>> = {
  wide: '1512px',
  desktop: '1440px',
  tablet: '834px',
  mobile: '360px'
};
