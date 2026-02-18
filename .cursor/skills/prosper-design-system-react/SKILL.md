---
name: prosper-design-system-react
description: Prosper Design System (React) with Figma-aligned tokens. Use when implementing UI from Figma in React projects, building React screens from designs, or when the user mentions design tokens, Figma, or Prosper Design System in a React context. Ensures all styling uses design tokens—no hardcoded colors, spacing, or typography.
---

# Prosper Design System (React)

A token-based React design system with Figma naming fidelity. All styling MUST use design tokens—no hardcoded values. Use this skill when implementing any Figma design in React so the agent maps design styles to tokens correctly.

## Core Principle

```
❌ NEVER: color: '#191919', fontSize: 16, padding: 16
✅ ALWAYS: ds.colors.textPrimary, ds.typography.lineDefaultMedium, ds.spacing.md
```

## Package Import

Tokens live in the `prosper-design-system-react` package. In apps that depend on it:

```ts
import {
  DesignSystemProvider,
  useDesignSystem,
  themeLight,
  themeDark,
  getOriginalName,
  getFigmaSafeName,
  typographyToStyle,
} from 'prosper-design-system-react';
```

## Theme Setup

Wrap the app with `DesignSystemProvider` and use the `useDesignSystem()` hook in components:

```tsx
import { DesignSystemProvider, useDesignSystem } from 'prosper-design-system-react';

function App() {
  return (
    <DesignSystemProvider mode="light">
      <MyApp />
    </DesignSystemProvider>
  );
}

// In any component:
function MyComponent() {
  const ds = useDesignSystem();
  return <div style={{ color: ds.colors.textPrimary }}>Content</div>;
}
```

Alternatively, inject CSS custom properties with `getCssVarsLight()` / `getCssVarsDark()` and use `var(--ds-color-text-primary)`, `var(--ds-spacing-md)`, etc. in CSS or styled-components.

## Quick Reference

### Accessing Tokens

```tsx
// Via useDesignSystem() (theme-aware - PREFERRED)
const ds = useDesignSystem();
ds.colors.textPrimary
ds.colors.bgPrimary
ds.spacing.md
ds.radius.xl
ds.shadows.shadow200
// Typography: use typographyToStyle(ds.typography.lineDefaultMedium) for style object

// Via theme object (static)
import { themeLight, themeDark } from 'prosper-design-system-react';
themeLight.colors.textPrimary
themeLight.spacing.md
```

### CSS Variables (if using getCssVarsLight/Dark)

- Colors: `var(--ds-color-text-primary)`, `var(--ds-color-bg-primary)`
- Spacing: `var(--ds-spacing-md)`, `var(--ds-spacing-xl)`
- Radius: `var(--ds-radius-xl)`
- Shadows: `var(--ds-shadow-200)`

---

## Figma Implementation Workflow

When implementing UI from Figma in React:

1. **Map Figma styles to design system tokens.** Match Figma style names to token names:
   - Figma "text/primary" or "✦/text/primary" → `ds.colors.textPrimary` or `var(--ds-color-text-primary)`
   - Figma "bg/primary" → `ds.colors.bgPrimary`
   - Figma "spacing/md" → `ds.spacing.md` or `var(--ds-spacing-md)`
   - Figma "radius/xl" → `ds.radius.xl` or `var(--ds-radius-xl)`
   - Figma "Display/Large" → `ds.typography.displayLarge` (use `typographyToStyle(ds.typography.displayLarge)` for styles)

2. **Resolve Figma token names to JS identifiers.** Use the package exports:
   - `getFigmaSafeName('✦/text/primary')` → `'textPrimary'` (use with `ds.colors.textPrimary`)
   - `getOriginalName('textPrimary')` → `'✦/text/primary'` (for reverse lookup)

3. **Map Figma components to token-based React:**
   - Cards: `ds.colors.bgSecondary` or `bgPrimary`, `ds.radius.xl`, `ds.shadows.shadow200`, padding `ds.spacing.md` or `edgeInsets.card`
   - Primary buttons: `ds.colors.bgActionPrimary`, `ds.colors.textActionPrimary`, `ds.radius.xl`
   - Status chips: `signalBgPositivePrimary` / `signalTextPositive` for success; `signalBgNegativePrimary` / `signalTextNegative` for error; `ds.radius.full`
   - Dividers: `ds.colors.borderPrimary`
   - Icons: use SVG assets from the repo (e.g. `assets/icons/`) and color with `ds.colors.iconPrimary` or signal colors—never hardcode fill color.

4. **Never hardcode values from Figma.** If a Figma frame uses "16px padding", use `ds.spacing.md` (16), not `padding: 16`. If a color is "#191919", use `ds.colors.textPrimary` (or the correct semantic token), not `color: '#191919'`.

---

## Token Categories

### Colors (100+ tokens)

Access: `ds.colors.<token>` or `var(--ds-color-<kebab-token>)`

| Category | Tokens | Purpose |
|----------|--------|---------|
| **Text** | `textPrimary`, `textSecondary`, `textTertiary`, `textDisabled` | All typography |
| **Background** | `bgPrimary`, `bgSecondary`, `bgTertiary`, `bgDisabled` | Surfaces |
| **Border** | `borderPrimary`, `borderSecondary`, `borderHighContrast` | Edges, dividers |
| **Icon** | `iconPrimary`, `iconActionPrimary` | Icon coloring |
| **Signal** | `signalTextPositive`, `signalTextNegative`, `signalTextWarning` | Status |
| **Chart** | `chartGreenSeries1st`...`5th` (9 palettes) | Data visualization |
| **Brand** | `insightsBg`, `insightsText`, `directMutualFunds` | Product-specific |

**Key values (Light / Dark):** `textPrimary` #191919 / #FCFEFF · `bgPrimary` #FFFFFF / #101112 · `signalTextPositive` #23625E / #4EB3A9 · `signalTextNegative` #AB2626 / #FF5757

### Typography (27 styles)

Access: `ds.typography.<style>`. Font: **Inter**; weights 400, 500, 600. Use `typographyToStyle(ds.typography.lineDefaultMedium)` for a React style object.

| Style | Size | Weight | Use For |
|-------|------|--------|---------|
| `displayLarge` | 40px | 600 | Hero numbers |
| `displayDefault` | 32px | 600 | Page titles |
| `headingLarge` | 28px | 600 | Section titles |
| `headingDefault` | 24px | 600 | Card titles |
| `headingSmall` | 20px | 600 | Subsections |
| `lineLargeRegular/Medium/Bold` | 18px | 400/500/600 | Single-line content |
| `lineDefaultRegular/Medium/Bold` | 16px | 400/500/600 | Body text |
| `lineSmallRegular/Medium/Bold` | 14px | 400/500/600 | Secondary text |
| `paraLarge/Default/Small*` | 18/16/14px | 400/500/600 | Paragraphs |
| `uppercaseDefault/Bold` | 12px | 500/600 | Labels, tags |
| `disclaimerDefault/Small` | 12/10px | 500 | Fine print |
| `numberLarge/Default/Small` | 40/32/24px | 600 | Financial figures |

### Spacing (15 tokens)

Access: `ds.spacing.<token>` or `var(--ds-spacing-<token>)`

| Token | Value | Token | Value |
|-------|-------|-------|-------|
| `px` | 1px | `md` | 16px |
| `pxpx` | 2px | `lg` | 20px |
| `xs2` | 4px | `xl` | 24px |
| `xs` | 8px | `xl2`–`xl8` | 32–80px |
| `sm` | 12px | | |

**Helpers:** `edgeInsets.page`, `edgeInsets.card`, `edgeInsets.listItem` (from package).

### Radius (3 tokens)

Access: `ds.radius.<token>` or `var(--ds-radius-<token>)`

| Token | Value | Use |
|-------|-------|-----|
| `xl` | 16px | Cards, buttons, inputs |
| `xl3` | 24px | Large cards, modals |
| `full` | 9999px | Pills, avatars |

### Shadows (4 levels)

Access: `ds.shadows.<level>` or `var(--ds-shadow-<level>)`

| Level | Use For |
|-------|---------|
| `shadow200` | Subtle elevation (cards) |
| `shadow400` | Medium elevation (dropdowns) |
| `shadow500` | Elevated (modals) |
| `shadow700` | High elevation (dialogs) |

### Icons

Icons are SVG assets (see repo `assets/icons/` or the design system package). Use them with color from tokens: `ds.colors.iconPrimary` or signal colors. Do not hardcode fill or color on icons.

---

## Implementation Patterns

### Standard box (inline styles)

```tsx
function Box() {
  const ds = useDesignSystem();
  return (
    <div
      style={{
        padding: ds.spacing.md,
        margin: `${ds.spacing.xs}px 0`,
        backgroundColor: ds.colors.bgSecondary,
        borderRadius: ds.radius.xl,
        border: `1px solid ${ds.colors.borderPrimary}`,
      }}
    >
      <p
        style={{
          ...typographyToStyle(ds.typography.lineDefaultMedium),
          color: ds.colors.textPrimary,
        }}
      >
        Content
      </p>
    </div>
  );
}
```

### Card with shadow

```tsx
function Card() {
  const ds = useDesignSystem();
  return (
    <div
      style={{
        padding: ds.spacing.md,
        backgroundColor: ds.colors.bgPrimary,
        borderRadius: ds.radius.xl,
        boxShadow: ds.shadows.shadow200,
      }}
    >
      <h3 style={{ ...typographyToStyle(ds.typography.headingSmall), color: ds.colors.textPrimary }}>
        Title
      </h3>
      <p
        style={{
          marginTop: ds.spacing.xs,
          ...typographyToStyle(ds.typography.lineSmallRegular),
          color: ds.colors.textSecondary,
        }}
      >
        Description
      </p>
    </div>
  );
}
```

### With styled-components or CSS modules

```tsx
import { useDesignSystem } from 'prosper-design-system-react';
import styled from 'styled-components';

function CardStyled() {
  const ds = useDesignSystem();
  const CardWrapper = styled.div`
    padding: ${ds.spacing.md}px;
    background-color: ${ds.colors.bgPrimary};
    border-radius: ${ds.radius.xl}px;
    box-shadow: ${ds.shadows.shadow200};
  `;
  return (
    <CardWrapper>
      <h3 style={{ ...typographyToStyle(ds.typography.headingSmall), color: ds.colors.textPrimary }}>
        Title
      </h3>
    </CardWrapper>
  );
}
```

Or use CSS variables after injecting theme: `padding: var(--ds-spacing-md); background: var(--ds-color-bg-primary);`.

### Status indicator

```tsx
function StatusChip({ value }: { value: string }) {
  const ds = useDesignSystem();
  return (
    <span
      style={{
        padding: `${ds.spacing.xs2}px ${ds.spacing.sm}px`,
        backgroundColor: ds.colors.signalBgPositivePrimary,
        borderRadius: ds.radius.full,
        ...typographyToStyle(ds.typography.lineSmallBold),
        color: ds.colors.signalTextPositive,
      }}
    >
      {value}
    </span>
  );
}
```

---

## Validation Checklist

Before completing any UI work, verify:

- [ ] **No hardcoded colors** — All colors use `ds.colors.<token>` or `var(--ds-color-*)`
- [ ] **No hardcoded sizes** — All spacing uses `ds.spacing.<token>` or `var(--ds-spacing-*)`
- [ ] **No hardcoded fonts** — All text uses `ds.typography.<style>` via `typographyToStyle()` or equivalent
- [ ] **No hardcoded radius** — All corners use `ds.radius.<token>` or `var(--ds-radius-*)`
- [ ] **Icons use token colors** — Icon fill/color from `ds.colors.iconPrimary` or signal colors
- [ ] **Theme-aware** — Component works in both light and dark if app supports it

---

## Package Files (reference)

When the app depends on `prosper-design-system-react`, token sources are in this repo:

- **Theme:** `packages/prosper-design-system-react/src/theme.ts`
- **Colors:** `packages/prosper-design-system-react/src/colors.ts`
- **Typography:** `packages/prosper-design-system-react/src/typography.ts`
- **Spacing:** `packages/prosper-design-system-react/src/spacing.ts`
- **Radius:** `packages/prosper-design-system-react/src/radius.ts`
- **Shadows:** `packages/prosper-design-system-react/src/shadows.ts`
- **Figma name mapping:** `packages/prosper-design-system-react/src/tokenNames.ts` (`getOriginalName`, `getFigmaSafeName`)
- **Context/hook:** `packages/prosper-design-system-react/src/DesignSystemContext.tsx` (`useDesignSystem`)

For install and usage, see `packages/prosper-design-system-react/README.md`.
