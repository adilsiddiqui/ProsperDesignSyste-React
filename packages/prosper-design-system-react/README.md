# prosper-design-system-react

Prosper Design System tokens and theme for React — Figma-aligned design tokens. Use this package so the Cursor/Codex agent (with the **prosper-design-system-react** skill) can apply token-based styling when implementing Figma designs in React.

## Install

From this repo (git dependency):

```json
{
  "dependencies": {
    "prosper-design-system-react": "git+https://github.com/<owner>/ProsperDesignSystem.git#main"
  }
}

// If the package lives in packages/prosper-design-system-react:
"prosper-design-system-react": "git+https://github.com/<owner>/ProsperDesignSystem.git#main:packages/prosper-design-system-react"
```

Or copy the `packages/prosper-design-system-react` folder into your monorepo and link it.

## Setup

### Option 1: ThemeProvider + hook

Wrap your app with `DesignSystemProvider` and use `useDesignSystem()` in components:

```tsx
import { DesignSystemProvider, useDesignSystem } from 'prosper-design-system-react';

function App() {
  return (
    <DesignSystemProvider mode="light">
      <MyApp />
    </DesignSystemProvider>
  );
}

function Card() {
  const ds = useDesignSystem();
  return (
    <div
      style={{
        padding: ds.spacing.md,
        backgroundColor: ds.colors.bgSecondary,
        borderRadius: ds.radius.xl,
        boxShadow: ds.shadows.shadow200,
      }}
    >
      <p style={{ color: ds.colors.textPrimary }}>Content</p>
    </div>
  );
}
```

### Option 2: CSS custom properties

Generate and inject CSS vars (e.g. in your root layout):

```tsx
import { getCssVarsLight, getCssVarsDark } from 'prosper-design-system-react';

// Inject light theme
const lightCss = getCssVarsLight('ds');
document.documentElement.innerHTML += `<style>${lightCss}</style>`;
```

Then use in CSS: `color: var(--ds-color-text-primary);`, `padding: var(--ds-spacing-md);`, etc.

## Token reference

- **Colors:** `theme.colors.textPrimary`, `theme.colors.bgPrimary`, etc. (or `var(--ds-color-*)`).
- **Spacing:** `theme.spacing.md` (16), `theme.spacing.xl` (24), etc.
- **Radius:** `theme.radius.xl` (16), `theme.radius.full` (9999).
- **Shadows:** `theme.shadows.shadow200`, `shadow400`, `shadow500`, `shadow700`.
- **Typography:** `theme.typography.lineDefaultMedium`, etc. Use `typographyToStyle(theme.typography.lineDefaultMedium)` for React styles.

## Figma name mapping

Use `getOriginalName('textPrimary')` → `'✦/text/primary'` and `getFigmaSafeName('✦/text/primary')` → `'textPrimary'` to map between Figma style names and token identifiers.

## Cursor / Codex skill

Copy the repo’s `skill/` folder to `.cursor/skills/prosper-design-system-react/` so the agent uses design tokens (no hardcoded colors, spacing, or typography) when implementing Figma in React.
