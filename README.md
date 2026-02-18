# Prosper Design System

This repo provides the **Prosper Design System** for **React** and a Cursor/Codex skill (**prosper-design-system-react**) for token-based React UI from Figma. All styling uses design tokens—no hardcoded colors, spacing, or typography.

The canonical skill and primary consumption are **React**. A legacy Flutter implementation remains in this repo (see [Flutter (legacy)](#flutter-legacy) below) for reference.

## React Design System

### Package

The React design tokens and theme live in **`packages/prosper-design-system-react/`**:

- **Theme:** Light/dark palettes (colors, spacing, radius, typography, shadows)
- **React:** `DesignSystemProvider`, `useDesignSystem()` hook
- **CSS variables:** `getCssVarsLight()` / `getCssVarsDark()` for `var(--ds-*)` usage
- **Figma mapping:** `getOriginalName()`, `getFigmaSafeName()` for Figma token names

See [packages/prosper-design-system-react/README.md](packages/prosper-design-system-react/README.md) for install and usage.

### Using this design system in another project (React)

You can use the Prosper Design System and its Cursor skill in other React apps so that implementing Figma designs uses tokens instead of hardcoded values.

1. **Cursor skill** — Copy the skill into your project so Cursor uses it when implementing UI from Figma in React:
   - Copy the contents of the [skill/](skill/) folder into your project as **`.cursor/skills/prosper-design-system-react/`**, or
   - Copy [.cursor/skills/prosper-design-system-react/](.cursor/skills/prosper-design-system-react/) into your repo as `.cursor/skills/prosper-design-system-react/`.

2. **React dependency** — Add the design system package. From this repo (git dependency):
   ```json
   {
     "dependencies": {
       "prosper-design-system-react": "git+https://github.com/<your-org>/ProsperDesignSystem.git#main"
     }
   }
   ```
   If the package is in a monorepo subfolder, use the appropriate path or workspace reference (see [packages/prosper-design-system-react/README.md](packages/prosper-design-system-react/README.md)).

3. **App setup** — In your React app:
   - Wrap the app with `<DesignSystemProvider mode="light">` (or `mode="dark"`).
   - Use `useDesignSystem()` in components to access `ds.colors`, `ds.spacing`, `ds.radius`, `ds.shadows`, `ds.typography`.
   - Optionally inject CSS vars with `getCssVarsLight()` / `getCssVarsDark()` and use `var(--ds-color-text-primary)`, etc.
   - Load the **Inter** font (used by the typography tokens).

When implementing from Figma in React, use the **prosper-design-system-react** skill in Cursor so the agent applies token-based styling and Figma name mapping.

### Codex users

To install the skill for Codex:

```bash
scripts/install-skill-from-github.py --repo <owner>/ProsperDesignSystem --path skill --name prosper-design-system-react
```

(Requires the Codex skill-installer; installs into `$CODEX_HOME/skills`.)

---

## Flutter (legacy)

This repository also contains a **Flutter** design system implementation under [lib/](lib/) (Dart package at repo root). It is kept for reference; the **canonical skill and primary consumption are React**. If you still use the Flutter package:

- Flutter token sources: [lib/design_system/](lib/design_system/) (colors, typography, spacing, radius, shadows, icons, theme).
- The Cursor skill for Flutter (**prosper-design-system-flutter**) has been replaced by **prosper-design-system-react**. For Flutter-only workflows you would need to restore or maintain a Flutter skill separately.

---

## Repository structure

- **packages/prosper-design-system-react/** — React design tokens and theme (canonical for new use).
- **skill/** — Standalone export of the Cursor/Codex skill (React). Copy to `.cursor/skills/prosper-design-system-react/` or install via Codex.
- **.cursor/skills/prosper-design-system-react/** — Same skill for use inside this repo.
- **lib/** — Legacy Flutter design system (see [Flutter (legacy)](#flutter-legacy) above).
