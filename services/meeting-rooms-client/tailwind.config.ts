import type { Config } from 'tailwindcss';
import { colors } from './src/app/[locale]/(shared)/design-system/_colors';
import { typography } from './src/app/[locale]/(shared)/design-system/_typography';
import { elevations } from './src/app/[locale]/(shared)/design-system/_elevations';
import { screens } from './src/app/[locale]/(shared)/design-system/_screens';

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true
  },
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      screens: {
        ...screens
      },
      backgroundImage: {
        landing: `linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 100%), 
                   linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.4) 100%), 
                   url('/images/background.webp')`,
        landingMobile: `url('/images/background-mobile.webp')`
      },
      borderRadius: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px'
      },
      height: {
        '85lvh': '85lvh'
      },
      colors,
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        }
      }
    },
    fontSize: typography,
    boxShadow: {
      ...elevations,
      sm: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
      search: '0px 1px 2px 0px rgba(75, 77, 104, 0.05)',
      button: '0px 1px 2px 0px rgba(16, 24, 40, 0.05)',
      input: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
      todayCalendar: '0 0 0 1px #e8eaf1'
    }
  },
  plugins: [require('@tailwindcss/aspect-ratio'), require('@tailwindcss/forms')]
};
export default config;
