/**
 * Full theme: colors + spacing + radius + typography + shadows.
 */

import type { ColorPalette } from './colors';
import type { ShadowPalette } from './shadows';
import { colorsLight, colorsDark } from './colors';
import { spacing } from './spacing';
import { radius } from './radius';
import { typography } from './typography';
import { shadowsLight, shadowsDark } from './shadows';

export interface DSTheme {
  colors: ColorPalette;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  shadows: ShadowPalette;
  isDark: boolean;
}

export const themeLight: DSTheme = {
  colors: colorsLight,
  spacing,
  radius,
  typography,
  shadows: shadowsLight,
  isDark: false,
};

export const themeDark: DSTheme = {
  colors: colorsDark,
  spacing,
  radius,
  typography,
  shadows: shadowsDark,
  isDark: true,
};
