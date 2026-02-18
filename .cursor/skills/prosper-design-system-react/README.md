# Prosper Design System — Cursor Skill (React)

This skill teaches Cursor (and developers) to implement React UI from Figma using the **Prosper Design System**: a token-based design system with Figma naming fidelity. All styling uses design tokens—no hardcoded colors, spacing, or typography.

## What this skill does

- Ensures UI is built with `ds.colors`, `ds.typography`, `ds.spacing`, `ds.radius`, `ds.shadows` (via `useDesignSystem()`) or CSS variables `var(--ds-*)` instead of magic numbers or hardcoded colors.
- Provides a **Figma implementation workflow**: map Figma styles to tokens, use `getFigmaSafeName(figmaName)` to resolve Figma token names to JS identifiers, and map common components (cards, buttons, status chips) to token-based React.
- Includes a validation checklist so the agent verifies token-only styling and theme-aware behavior before finishing.

## How to use this skill in Cursor

1. **Copy this folder** into your project’s Cursor skills directory:
   - Copy `.cursor/skills/prosper-design-system-react/` (this folder) into your repo as `.cursor/skills/prosper-design-system-react/`.
2. Alternatively, copy the contents of the repo’s **skill/** folder (at the repository root) into your project as `.cursor/skills/prosper-design-system-react/`.

Cursor will then have access to the skill when you (or the agent) are implementing UI from Figma in React or working with design tokens.

## How to add the design system package to your React app

Add the Prosper Design System React package as a **git dependency** or from the monorepo:

```json
{
  "dependencies": {
    "prosper-design-system-react": "git+https://github.com/<owner>/ProsperDesignSystem.git#main"
  }
}
```

If the package lives in a subfolder, use a workspace or path reference (see main repo README).

Then in your app:

1. **Theme:** Wrap the app with `<DesignSystemProvider mode="light">` (or `mode="dark"`) and use `useDesignSystem()` in components.
2. **Optional CSS vars:** Use `getCssVarsLight()` / `getCssVarsDark()` to inject `--ds-*` variables and style with `var(--ds-color-text-primary)`, etc.
3. **Fonts:** The design system uses **Inter**. Ensure Inter is loaded in your app.
4. **Icons:** Use SVG assets from the repo (`assets/icons/`) and color them with `ds.colors.iconPrimary` or signal colors.

**Import in your code:**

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

## Links

- **Package README:** `packages/prosper-design-system-react/README.md` in this repo.
- **Main repo:** The repository that contains this skill and the React package (see root README for “Using this design system in another project”).
