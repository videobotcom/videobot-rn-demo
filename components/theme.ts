export const colors = {
  background: '#0f1117',
  surface: '#171a23',
  surfaceAlt: '#1d2130',
  border: '#2a2f42',
  text: '#e6e8ef',
  muted: '#9aa1b8',
  dim: '#6b7288',
  /** Videobot brand purple. */
  accent: '#351DDA',
  accentSoft: '#6C5CE7',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
  code: '#8be9fd',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
} as const;

export const mono = { fontFamily: 'Menlo' } as const;
