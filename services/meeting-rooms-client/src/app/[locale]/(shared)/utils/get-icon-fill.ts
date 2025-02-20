import { BASE_GREEN_COLORS, BASE_RED_COLORS, MIDNIGHT_COLORS, NEBULA_COLORS } from '@/app/[locale]/(shared)/design-system/_colors';

export const getIconFill = (fill: 'strong' | 'default' | 'red' | 'green' | 'white'): { fill: string } => {
  switch (fill) {
    case 'strong':
      return { fill: MIDNIGHT_COLORS['DEFAULT'] };
    case 'default':
      return { fill: NEBULA_COLORS['DEFAULT'] };
    case 'red':
      return { fill: BASE_RED_COLORS['600'] };
    case 'green':
      return { fill: BASE_GREEN_COLORS['600'] };
    case 'white':
      return { fill: 'white' };
    default:
      return { fill: MIDNIGHT_COLORS['DEFAULT'] };
  }
};
