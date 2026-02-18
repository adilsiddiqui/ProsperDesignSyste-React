/**
 * Design system spacing tokens (px). Aligned with Figma spacing/* tokens.
 */

export const spacing = {
  px: 1,
  pxpx: 2,
  xs2: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xl2: 32,
  xl3: 40,
  xl4: 48,
  xl5: 56,
  xl6: 64,
  xl7: 72,
  xl8: 80,
} as const;

export const spacingMinus = {
  minusPx: -1,
  minusPxpx: -2,
  minusXs2: -4,
  minusXs: -8,
  minusSm: -12,
  minusMd: -16,
  minusLg: -20,
  minusXl: -24,
  minusXl2: -32,
  minusXl3: -40,
  minusXl4: -48,
  minusXl5: -56,
  minusXl6: -64,
  minusXl7: -72,
  minusXl8: -80,
} as const;

export const edgeInsets = {
  page: { horizontal: spacing.xl, vertical: spacing.md },
  card: { all: spacing.md },
  listItem: { horizontal: spacing.md, vertical: spacing.sm },
} as const;
