/**
 * Design system typography. Font: Inter; weights 400, 500, 600.
 * Aligned with Figma typography tokens (mobile variant).
 */

export const fontFamily = 'Inter';

export interface TypographyStyle {
  fontSize: number;
  fontWeight: 400 | 500 | 600;
  lineHeight: number;
  letterSpacing: number;
}

export const typography: Record<string, TypographyStyle> = {
  displayLarge: { fontSize: 40, fontWeight: 600, lineHeight: 1.2, letterSpacing: -1 },
  displayDefault: { fontSize: 32, fontWeight: 600, lineHeight: 1.25, letterSpacing: -0.8 },
  displaySmall: { fontSize: 32, fontWeight: 600, lineHeight: 1.25, letterSpacing: -0.8 },
  headingLarge: { fontSize: 28, fontWeight: 600, lineHeight: 1.143, letterSpacing: -0.7 },
  headingDefault: { fontSize: 24, fontWeight: 600, lineHeight: 1.333, letterSpacing: -0.48 },
  headingSmall: { fontSize: 20, fontWeight: 600, lineHeight: 1.2, letterSpacing: -0.4 },
  lineLargeRegular: { fontSize: 18, fontWeight: 400, lineHeight: 1.333, letterSpacing: -0.27 },
  lineLargeMedium: { fontSize: 18, fontWeight: 500, lineHeight: 1.333, letterSpacing: -0.27 },
  lineLargeBold: { fontSize: 18, fontWeight: 600, lineHeight: 1.333, letterSpacing: -0.27 },
  paraLargeRegular: { fontSize: 18, fontWeight: 400, lineHeight: 1.556, letterSpacing: -0.27 },
  paraLargeMedium: { fontSize: 18, fontWeight: 500, lineHeight: 1.556, letterSpacing: -0.27 },
  paraLargeBold: { fontSize: 18, fontWeight: 600, lineHeight: 1.556, letterSpacing: -0.27 },
  lineDefaultRegular: { fontSize: 16, fontWeight: 400, lineHeight: 1.25, letterSpacing: -0.24 },
  lineDefaultMedium: { fontSize: 16, fontWeight: 500, lineHeight: 1.25, letterSpacing: -0.24 },
  lineDefaultBold: { fontSize: 16, fontWeight: 600, lineHeight: 1.25, letterSpacing: -0.24 },
  paraDefaultRegular: { fontSize: 16, fontWeight: 400, lineHeight: 1.5, letterSpacing: -0.24 },
  paraDefaultMedium: { fontSize: 16, fontWeight: 500, lineHeight: 1.5, letterSpacing: -0.24 },
  paraDefaultBold: { fontSize: 16, fontWeight: 600, lineHeight: 1.5, letterSpacing: -0.24 },
  lineSmallRegular: { fontSize: 14, fontWeight: 400, lineHeight: 1.143, letterSpacing: -0.14 },
  lineSmallMedium: { fontSize: 14, fontWeight: 500, lineHeight: 1.143, letterSpacing: -0.14 },
  lineSmallBold: { fontSize: 14, fontWeight: 600, lineHeight: 1.143, letterSpacing: -0.14 },
  paraSmallRegular: { fontSize: 14, fontWeight: 400, lineHeight: 1.429, letterSpacing: -0.14 },
  paraSmallMedium: { fontSize: 14, fontWeight: 500, lineHeight: 1.429, letterSpacing: -0.14 },
  paraSmallBold: { fontSize: 14, fontWeight: 600, lineHeight: 1.429, letterSpacing: -0.14 },
  uppercaseDefault: { fontSize: 12, fontWeight: 500, lineHeight: 1.333, letterSpacing: 0.6 },
  uppercaseBold: { fontSize: 12, fontWeight: 600, lineHeight: 1.333, letterSpacing: 0.6 },
  disclaimerDefault: { fontSize: 12, fontWeight: 500, lineHeight: 1.333, letterSpacing: 0 },
  disclaimerParaDefault: { fontSize: 12, fontWeight: 400, lineHeight: 1.667, letterSpacing: 0 },
  disclaimerSmall: { fontSize: 10, fontWeight: 500, lineHeight: 1.2, letterSpacing: 0.1 },
  disclaimerParaSmall: { fontSize: 10, fontWeight: 400, lineHeight: 1.6, letterSpacing: 0.1 },
  numberLarge: { fontSize: 40, fontWeight: 600, lineHeight: 1.2, letterSpacing: -1 },
  numberDefault: { fontSize: 32, fontWeight: 600, lineHeight: 1.25, letterSpacing: -0.8 },
  numberSmall: { fontSize: 24, fontWeight: 600, lineHeight: 1.333, letterSpacing: -0.48 },
};

/** Convert a typography style to a React/CSS style object */
export function typographyToStyle(style: TypographyStyle): {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
} {
  return {
    fontFamily,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
  };
}
