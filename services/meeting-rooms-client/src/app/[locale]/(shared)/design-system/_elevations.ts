import { KeyValuePair, ResolvableTo } from 'tailwindcss/types/config';

export const elevations: ResolvableTo<KeyValuePair<string, string>> = {
  elevationXs: '0px 1px 3px 0px rgba(17, 17, 17, 0.10), 0px 1px 2px 0px rgba(17, 17, 17, 0.06);',
  elevationSm: '0px 4px 6px -1px rgba(17, 17, 17, 0.10), 0px 2px 4px -1px rgba(17, 17, 17, 0.06);',
  elevationMd: '0px 10px 15px -3px rgba(17, 17, 17, 0.10), 0px 4px 6px -2px rgba(17, 17, 17, 0.05);',
  elevationLg: '0px 15px 40px -4px rgba(0, 0, 0, 0.14), 0px 4px 8px -2px rgba(17, 17, 17, 0.05)',
  elevationXl: '0px 4px 8px -2px rgba(0, 0, 0, 0.05), 0px 16px 72px -4px rgba(0, 0, 0, 0.18)'
};
