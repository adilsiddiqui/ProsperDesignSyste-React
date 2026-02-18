/**
 * Figma token name ↔ JS/TS identifier mapping.
 * Mirrors lib/design_system/tokens/token_names.dart for same Figma fidelity in React.
 */

const dartToFigma: Record<string, string> = {
  textPrimary: '✦/text/primary',
  textSecondary: '✦/text/secondary',
  textTertiary: '✦/text/tertiary',
  textDisabled: '✦/text/disabled',
  textActionPrimary: '✦/text/action primary',
  textActionSecondary: '✦/text/action secondary',
  bgPrimary: '✦/bg/primary',
  bgSecondary: '✦/bg/secondary',
  bgTertiary: '✦/bg/tertiary',
  bgDisabled: '✦/bg/disabled',
  bgActionPrimary: '✦/bg/action primary',
  bgActionSecondary: '✦/bg/action secondary',
  borderPrimary: '✦/border/primary',
  borderSecondary: '✦/border/secondary',
  borderHighContrast: '✦/border/high contrast',
  borderFocused: '✦/border/focused',
  borderActionPrimary: '✦/border/action primary',
  borderActionHighContrast: '✦/border/action high contrast',
  borderMatchBackground: '✦/border/match background',
  iconPrimary: '✦/icon/primary',
  iconActionPrimary: '✦/icon/action primary',
  iconActionSecondary: '✦/icon/action secondary',
  directMutualFunds: '🎨/direct mutual funds',
  regularMutualFunds: '🎨/regular mutual funds',
  monthlyExpenses: '🎨/monthly expenses',
  excessBalance: '🎨/excess balance',
  insightsBg: '🎨/insights bg',
  insightsText: '🎨/insights text',
  goalPlanningHighContrast: '🎨/goal planning high contrast',
  goalPlanningLowContrast: '🎨/goal planning low contrast',
  mainAlwaysWhite: '🚨/main/always white',
  mainAlwaysBlack: '🚨/main/always black',
  alphaOverlay: '🚨/alpha/overlay',
  alphaPrimary0: '🚨/alpha/primary 0%',
  alphaInverted0: '🚨/alpha/inverted 0%',
  statesHoverPrimary: '🚨/states/hover primary',
  statesPressedPrimary: '🚨/states/pressed primary',
  statesHoverInverted: '🚨/states/hover inverted',
  statesPressedInverted: '🚨/states/pressed inverted',
  signalTextNegative: '🚦/text/negative',
  signalTextWarning: '🚦/text/warning',
  signalTextPositive: '🚦/text/positive',
  spacingPx: 'spacing/px',
  spacingPxpx: 'spacing/pxpx',
  spacing2xs: 'spacing/2xs',
  spacingXs: 'spacing/xs',
  spacingSm: 'spacing/sm',
  spacingMd: 'spacing/md',
  spacingLg: 'spacing/lg',
  spacingXl: 'spacing/xl',
  spacing2xl: 'spacing/2xl',
  spacing3xl: 'spacing/3xl',
  radiusFull: 'radius/full',
  radiusXl: 'radius/xl',
  radius3xl: 'radius/3xl',
  shadow200: 'shadows with border/200',
  shadow400: 'shadows with border/400',
  shadow500: 'shadows with border/500',
  shadow700: 'shadows with border/700',
  displayLarge: 'Display/Large',
  displayDefault: 'Display/Default',
  headingLarge: 'Heading/Large',
  headingDefault: 'Heading/Default',
  headingSmall: 'Heading/Small',
  lineDefaultRegular: 'Line Default/Regular',
  lineDefaultMedium: 'Line Default/Medium',
  lineDefaultBold: 'Line Default/Bold',
  lineSmallRegular: 'Line Small/Regular',
  lineSmallMedium: 'Line Small/Medium',
  lineSmallBold: 'Line Small/Bold',
};

const figmaToJs: Record<string, string> = {};
for (const [js, figma] of Object.entries(dartToFigma)) {
  figmaToJs[figma] = js;
}

/** Returns the original Figma token name from a JS-safe identifier. */
export function getOriginalName(jsName: string): string | undefined {
  return dartToFigma[jsName];
}

/** Returns the JS-safe identifier from a Figma token name. */
export function getFigmaSafeName(figmaName: string): string | undefined {
  return figmaToJs[figmaName];
}

export { dartToFigma, figmaToJs };
