import { KeyValuePair, ResolvableTo } from 'tailwindcss/types/config';

export const typography: ResolvableTo<KeyValuePair<string, [fontSize: string, configuration: { lineHeight: string }]>> =
  {
    'display-xxl': ['4rem', { lineHeight: '4.75rem' }],
    'display-xl': ['3.5rem', { lineHeight: '4.25rem' }],
    'display-lg': ['3rem', { lineHeight: '3.75rem' }],
    'display-md': ['2.25rem', { lineHeight: '2.75rem' }],
    'display-sm': ['1.75rem', { lineHeight: '2.25rem' }],
    'display-xs': ['1.25rem', { lineHeight: '1.25rem' }],
    'body-xl': ['1.25rem', { lineHeight: '1.875rem' }],
    'body-lg': ['1.125rem', { lineHeight: '1.75rem' }],
    'body-md': ['1rem', { lineHeight: '1.5rem' }],
    'body-sm': ['0.875rem', { lineHeight: '1.25rem' }],
    'body-xs': ['0.75rem', { lineHeight: '1.125rem' }],
    'label-xl': ['1.25rem', { lineHeight: '1.875rem' }],
    'label-lg': ['1.125rem', { lineHeight: '1.75rem' }],
    'label-md': ['1rem', { lineHeight: '1.5rem' }],
    'label-sm': ['0.875rem', { lineHeight: '1.3125rem' }],
    'label-xs': ['0.75rem', { lineHeight: '1.125rem' }]
  };
