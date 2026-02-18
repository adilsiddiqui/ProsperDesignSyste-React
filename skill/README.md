# Prosper Design System — Cursor Skill (React, standalone export)

Copy the contents of this folder to your project as **`.cursor/skills/prosper-design-system-react/`** to use the Prosper Design System (React) skill in Cursor when implementing Figma designs in React.

The skill ensures the agent uses design tokens (colors, typography, spacing, radius, shadows) instead of hardcoded values and maps Figma styles to tokens via `getFigmaSafeName` / `getOriginalName`.

## Steps

1. **Copy this folder** into your repo:
   - Create `.cursor/skills/prosper-design-system-react/` in your project.
   - Copy `SKILL.md` (and this README if you like) into it.

2. **Add the React package** to your app:
   - See the main repository README: **"Using this design system in another project"** for the `prosper-design-system-react` dependency (git or workspace) and theme setup (`DesignSystemProvider`, `useDesignSystem`).

3. When implementing UI from Figma in React, the Cursor agent will use this skill to apply token-based styling and the Figma implementation workflow.

**Main repo:** The repository that contains this skill and the `prosper-design-system-react` package. See its root README for the full "Using this design system in another project" section and `packages/prosper-design-system-react/README.md` for the complete token reference.
