export const MIDNIGHT_COLORS = {
  DEFAULT: '#22213a',
  50: '#f2f4fb',
  100: '#e6ebf9',
  200: '#d2daf3',
  300: '#b7c1ea',
  400: '#9aa2df',
  500: '#8184d3',
  600: '#6a67c4',
  700: '#5b56ac',
  800: '#4a488b',
  900: '#403f70'
};

export const NEBULA_COLORS = {
  DEFAULT: '#4b4d68',
  50: '#f5f6f9',
  100: '#e8eaf1',
  200: '#d7dbe6',
  300: '#bbc2d5',
  350: '#a9b0c8',
  400: '#9aa4c0',
  500: '#818ab0',
  600: '#6f75a1',
  700: '#636692',
  800: '#545679',
  950: '#2e2e3d'
};

const DAWN_COLORS = {
  DEFAULT: '#9a8c98',
  50: '#f8f7f8',
  100: '#f2f1f2',
  200: '#e7e3e6',
  300: '#d4cdd4',
  400: '#b8aeb7',
  600: '#887a85',
  700: '#72646f',
  800: '#5f555d',
  900: '#524950',
  950: '#2e292d'
};

const ROSE_QUARTS_COLORS = {
  DEFAULT: '#caada7',
  50: '#faf7f6',
  100: '#f4edec',
  200: '#ebdfdd',
  300: '#dcc9c0',
  500: '#b18a82',
  600: '#9a7168',
  700: '#805c55',
  800: '#6b4f49',
  900: '#5b4541',
  950: '#30221f'
};

const BONE_WHITE_COLORS = {
  DEFAULT: '#f2e8e4',
  50: '#faf7f6',
  200: '#eee0da',
  300: '#e1c9c0',
  400: '#ceaa9b',
  500: '#ba8c79',
  600: '#a3725f',
  700: '#885e4d',
  800: '#725042',
  900: '#60463c',
  950: '#33231c'
};

export const BASE_GREEN_COLORS = {
  DEFAULT: '#499f68',
  50: '#f0f9f3',
  100: '#daf1df',
  200: '#b7e3c3',
  300: '#88cd9f',
  500: '#34955a',
  600: '#247746',
  700: '#1d5f3a',
  800: '#194c30',
  900: '#153f28',
  950: '#0b2316'
};

const BASE_ORANGE_COLORS = {
  DEFAULT: '#ffaf21',
  50: '#fff9eb',
  100: '#ffefc6',
  200: '#ffdd88',
  300: '#ffc64a',
  500: '#f98b07',
  600: '#dd6502',
  700: '#b74506',
  800: '#94340c',
  900: '#7a2b0d',
  950: '#461402'
};

export const BASE_RED_COLORS = {
  DEFAULT: '#dd5147',
  50: '#fdf4f3',
  100: '#fbe6e5',
  200: '#f9d2cf',
  300: '#f4b2ad',
  400: '#ec847d',
  600: '#cb4137',
  700: '#ab332a',
  800: '#8d2e27',
  900: '#762b26',
  950: '#40120f'
};

const MUTED_COLORS = {
  'muted-40': {
    DEFAULT: '#f1f5f966', // tight/slate
    dark: '#020617' // dark/state
  },
  'muted-50': {
    DEFAULT: '#f1f5f980' // tight/slate
  }
};

const ACCENT_COLORS = {
  'accent-50': {
    DEFAULT: '#f1f5f980' // tight/state
  }
};

const FOREGROUND_COLORS = {
  DEFAULT: '#64748b', // tight/state for muted foreground
  muted: {
    DEFAULT: '#f4f4f566', // Eight/zinc
    dark: '#27272a66' // dark/zinc
  }
};

const BORDER_COLORS = {
  'DEFAULT': '#71717a', // tight/zinc
  'muted-40': '#f1f5f966', // tight/state
  'destructive-50': '#dc2626' // tight/state destructive
};

const CARD_COLORS = {
  DEFAULT: '#ffffff', // card background
  foreground: '#1e293b' // card foreground
};

const POPOVER_COLORS = {
  DEFAULT: '#ffffff', // popover background
  foreground: '#09090b' // popover text
};

const DESTRUCTIVE_COLORS = {
  DEFAULT: '#dc2626',
  hover: {
    'destructive-10': '#dc26261a',
    'destructive-20': '#dc262633'
  }
};

const SUCCESS_COLORS = {
  DEFAULT: '#16a34a',
  hover: '#22c55e'
};

export const colors = {
  primary: NEBULA_COLORS['950'],
  disabled: '#d7d8e6',
  searchInput: '#808080',
  default: NEBULA_COLORS['800'],
  strong: MIDNIGHT_COLORS['DEFAULT'],
  link: MIDNIGHT_COLORS['600'],
  placeholder: NEBULA_COLORS['400'],
  error: '#ef4444',
  valid: BASE_GREEN_COLORS['500'],
  nebula: NEBULA_COLORS,
  midnight: MIDNIGHT_COLORS,
  dawn: DAWN_COLORS,
  roseQuartz: ROSE_QUARTS_COLORS,
  boneWhite: BONE_WHITE_COLORS,
  green: BASE_GREEN_COLORS,
  red: BASE_RED_COLORS,
  orange: BASE_ORANGE_COLORS,
  white: '#fff',
  transparent: 'transparent',
  success: SUCCESS_COLORS,
  destructive: DESTRUCTIVE_COLORS,
  popover: POPOVER_COLORS,
  card: CARD_COLORS,
  border: BORDER_COLORS,
  foreground: FOREGROUND_COLORS,
  muted: MUTED_COLORS,
  accent: ACCENT_COLORS
};
