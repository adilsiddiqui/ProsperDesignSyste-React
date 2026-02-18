/**
 * Generate CSS custom properties from a theme (colors, spacing, radius, shadows).
 * Use in a root style tag or inject at runtime for var(--ds-*) usage.
 */

import type { DSTheme } from './theme';

function kebab(s: string): string {
  return s.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');
}

export function toCssVars(theme: DSTheme, prefix = 'ds'): string {
  const lines: string[] = [];

  for (const [key, value] of Object.entries(theme.colors)) {
    if (typeof value === 'string') {
      lines.push(`  --${prefix}-color-${kebab(key)}: ${value};`);
    }
  }

  for (const [key, value] of Object.entries(theme.spacing)) {
    lines.push(`  --${prefix}-spacing-${kebab(key)}: ${value}px;`);
  }

  for (const [key, value] of Object.entries(theme.radius)) {
    lines.push(`  --${prefix}-radius-${kebab(key)}: ${value}px;`);
  }

  lines.push(`  --${prefix}-shadow-200: ${theme.shadows.shadow200};`);
  lines.push(`  --${prefix}-shadow-400: ${theme.shadows.shadow400};`);
  lines.push(`  --${prefix}-shadow-500: ${theme.shadows.shadow500};`);
  lines.push(`  --${prefix}-shadow-700: ${theme.shadows.shadow700};`);

  return `:root {\n${lines.join('\n')}\n}\n`;
}

import { themeLight, themeDark } from './theme';

export function getCssVarsLight(prefix = 'ds'): string {
  return toCssVars(themeLight, prefix);
}

export function getCssVarsDark(prefix = 'ds'): string {
  return toCssVars(themeDark, prefix);
}
