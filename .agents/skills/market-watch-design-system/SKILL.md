---
name: market-watch-design-system
description: Applies the Market Watch design system whenever UI is created or changed in the Angular frontend. Covers components, templates, pages, forms, buttons, inputs, cards, prices, status and sync indicators, colours, themes (light and dark), spacing, typography, motion and accessibility. Use it for any task that touches an HTML template, component styles, Tailwind classes, src/styles.css or src/material-theme.scss, even when the request never mentions the design system or styling. Supplies the token vocabulary, class recipes, hard rules and an audit script so every screen looks and behaves the same.
compatibility: Angular 22, Tailwind CSS 4.1.x, Node.js or Bun to run the audit script.
---

# Market Watch design system

The look is plum-led with warm neutrals, built for fast one-handed use in a busy market. The foundations were approved on 04-12-2026. Tokens are the only source of values: never type a colour, radius or duration by hand.

## Non-negotiables

Hold these even if you read nothing else. Each has a reason, so you can judge edge cases.

1. **Colour comes only from token classes** (`bg-canvas`, `text-ink`, `border-line-strong`). Never hex, `rgb()`, Tailwind palette classes (`bg-red-500`, `text-gray-700`), `bg-white`, `bg-black` or arbitrary colour values. Tokens flip with the theme; hand-typed colours break dark mode.
2. **No `dark:` variants.** Token values change under `[data-theme="dark"]`, so one class works in both themes. A `dark:` variant creates a second source of truth.
3. **Text on a fill uses that fill's paired token** (`text-on-brand` on `bg-brand`, `text-warning-on-fill` on `bg-warning-fill`). Warning fills take dark text, never white. Plum is never used for error or destructive states.
4. **Control edges use `border-line-strong`.** `border-line` is a decorative divider (about 1.4:1) and must never mark an input, checkbox or button edge.
5. **Tap targets are at least 44px** (`min-h-11`), and primary actions are 48px (`min-h-12`). Primary actions sit in the lower half of the screen so a thumb can reach them.
6. **Meaning never rests on colour alone.** Status, sync and estimate states always carry an icon and a text label.
7. **Never remove focus outlines.** The global focus ring comes from the token file. No `outline-none` without an equal replacement.
8. **Space follows the 4px grid** through Tailwind's scale. Text is in `rem`, body is 16px, and inputs are never below 16px.
9. **Motion is 100, 150 or 200ms** (`duration-100`, `duration-150`, `duration-200`), honours reduced motion, and never makes anyone wait on the network.
10. **Prices use tabular figures** (`tabular-nums`), the ₦ sign, and are never truncated. Text containers never have fixed widths; labels may grow by about a third.
11. **Behaviour comes from Angular Aria and the CDK.** Angular Material is for hard widgets only, such as a date picker. Add no other UI library.
12. **Build a component only when a screen needs it.** Move it to shared `ui/` only when two unrelated features need it.

## Workflow

Copy this checklist and tick it off:

- [ ] 1. Classify the task, then read the matching reference (table below).
- [ ] 2. Check that `src/styles.css` contains the tokens (search for `Market Watch design tokens`). If missing, install `assets/design-tokens.css` as `references/tokens.md` describes, before writing any component.
- [ ] 3. Reuse an existing component if one fits. Otherwise compose the element from the recipes.
- [ ] 4. Run the audit from the skill directory: `node scripts/audit-ui.mjs <path to src>`. Fix every error, then run it again until it is clean.
- [ ] 5. Check the result in light and dark, at a 360px width, and at 150% text size, using `references/accessibility.md`.
- [ ] 6. If you need a token, size or pattern that does not exist, use the closest existing one and tell the user what is missing. Do not invent values.

## What to read, and when

| You are about to... | Read |
| --- | --- |
| Choose any colour class, set up themes, or install tokens | `references/tokens.md` |
| Build a button, input, card, status tile, sync chip or price row | `references/recipes.md` |
| Set type size, spacing, target size, radius, motion, or handle long text | `references/type-space-motion.md` |
| Finish any UI task | `references/accessibility.md` |
| Understand why a rule exists, or settle a question the references do not answer | `references/foundations-proposal.md` |
| Change a colour value or resolve a colour conflict | `references/colour-direction.md` (the source of truth for colour) |
| See how something should look | `assets/style-guide.html`, the approved visual reference. Open it in a browser or search it for a pattern. Do not load the whole file into context. |

## Gotchas

- **Two names for each colour.** Classes use short names (`bg-canvas`). CSS custom properties keep the colour document's names (`--color-bg-canvas`). Never write `bg-bg-canvas` or `text-text-primary`; the audit flags them.
- **Tailwind 4.1 has no config file.** Theme settings live in CSS (`@theme`). Do not create `tailwind.config.js`, and do not change `.postcssrc.json`, which already loads the plugin.
- **The default palette is switched off** by the token file, so a palette class produces no style at all. If a colour seems missing, you used a palette class.
- **Dark mode is an attribute**, `data-theme="dark"` on `<html>`, not a class.
- **Sync states reuse the status colours.** Saved on device is info, waiting to sync is warning, synced is success, failed is error. The estimate marker is neutral and always contains the word "Estimate".
- **The font is not chosen.** Keep the system font stack. Do not import a web font.
- **Material is themed in `src/material-theme.scss`**, not with Tailwind overrides. Map tokens there only when a Material widget is first used.
- **Radius values are starting values** (6, 10 and 16px). Use `rounded-sm`, `rounded-md` and `rounded-lg`, never a pixel value.
- **Scope.** This system covers foundations. If a task needs a new pattern, build it from existing tokens and flag it for review.
