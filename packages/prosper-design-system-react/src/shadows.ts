/**
 * Design system shadow tokens as CSS box-shadow strings.
 * Light and dark palettes (same structure as Flutter ds_shadows.dart).
 */

export interface ShadowPalette {
  shadow200: string;
  shadow400: string;
  shadow500: string;
  shadow700: string;
}

export const shadowsLight: ShadowPalette = {
  shadow200: '0 0 1px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.1), 0 3px 8px rgba(0,0,0,0.1)',
  shadow400: '0 0 1px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1), 0 5px 12px rgba(0,0,0,0.13)',
  shadow500: '0 0 1px rgba(0,0,0,0.12), 0 2px 5px rgba(0,0,0,0.15), 0 10px 16px rgba(0,0,0,0.12)',
  shadow700: '0 0 1px rgba(0,0,0,0.08), 0 2px 5px rgba(0,0,0,0.15), 0 3px 12px rgba(0,0,0,0.05), 0 10px 24px rgba(0,0,0,0.18)',
};

export const shadowsDark: ShadowPalette = {
  shadow200: '0 1px 3px rgba(0,0,0,0.5), 0 3px 8px rgba(0,0,0,0.35)',
  shadow400: '0 5px 12px rgba(0,0,0,0.35), 0 1px 3px rgba(0,0,0,0.5)',
  shadow500: '0 10px 16px rgba(0,0,0,0.35), 0 2px 5px rgba(0,0,0,0.35)',
  shadow700: '0 10px 24px rgba(0,0,0,0.45), 0 3px 5px rgba(0,0,0,0.35)',
};
