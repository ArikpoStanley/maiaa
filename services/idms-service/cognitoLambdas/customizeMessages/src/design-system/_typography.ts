import { KeyValuePair, ResolvableTo } from 'tailwindcss/types/config';

export const typography: ResolvableTo<
  KeyValuePair<
    string,
    [
      fontSize: string,
      configuration: Partial<{
        lineHeight: string;
        letterSpacing: string;
        fontWeight: string | number;
      }>
    ]
  >
> = {
  xs: [
    '12px',
    {
      lineHeight: '16px',
      fontWeight: '400'
    }
  ],
  sm: [
    '14px',
    {
      lineHeight: '16px',
      fontWeight: '400'
    }
  ],
  base: [
    '16px',
    {
      lineHeight: '16px',
      fontWeight: '400'
    }
  ],
  lg: [
    '18px',
    {
      lineHeight: '28px',
      fontWeight: '400'
    }
  ],
  xl: [
    '20px',
    {
      lineHeight: '28px',
      fontWeight: '400'
    }
  ],
  '2xl': [
    '24px',
    {
      lineHeight: '32px',
      fontWeight: '400'
    }
  ],
  '3xl': [
    '28px',
    {
      lineHeight: '36px',
      fontWeight: '600'
    }
  ],
  '4xl': [
    '36px',
    {
      lineHeight: '40px',
      fontWeight: '600'
    }
  ],
  '5xl': [
    '48px',
    {
      lineHeight: '48px',
      fontWeight: '600'
    }
  ],
  '6xl': [
    '60px',
    {
      lineHeight: '60px',
      fontWeight: '600'
    }
  ],
  '7xl': [
    '72px',
    {
      lineHeight: '72px',
      fontWeight: '700'
    }
  ],
  '8xl': [
    '96px',
    {
      lineHeight: '96px',
      fontWeight: '700'
    }
  ],
  '9xl': [
    '128px',
    {
      lineHeight: '128px',
      fontWeight: '800'
    }
  ],
  'display-xs': [
    '20px',
    {
      lineHeight: '24px'
    }
  ],
  'label-sm': [
    '14px',
    {
      lineHeight: '14px'
    }
  ],
  'label-md': [
    '16px',
    {
      lineHeight: '16px'
    }
  ],
  'label-lg': [
    '18px',
    {
      lineHeight: '18px'
    }
  ],
  'body-sm': [
    '14px',
    {
      lineHeight: '20px'
    }
  ],
  'body-lg': [
    '18px',
    {
      lineHeight: '28px'
    }
  ]
};
