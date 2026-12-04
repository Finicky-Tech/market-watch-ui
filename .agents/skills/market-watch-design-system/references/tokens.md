# Tokens

Contents: where tokens live, colour classes, approved pairings, hard constraints, sync and estimate mapping, theme script.

## Where tokens live

- `src/styles.css` holds the tokens. If it does not contain `Market Watch design tokens`, paste the whole of `assets/design-tokens.css` directly after `@import "tailwindcss";`. Do not edit the values. Colour values come from `colour-direction.md`.
- `.postcssrc.json` already loads the Tailwind plugin. Leave it alone.
- `src/material-theme.scss` stays for Angular Material. When a Material widget is first used, map these tokens onto Material's own there. Do not restyle Material with Tailwind classes.
- `src/index.html` must set the theme before first paint, so there is no flash. Add this to `<head>` if it is missing:

```html
<script>
  document.documentElement.dataset.theme =
    matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
</script>
```

A user's own theme choice, once built, must set the same `data-theme` attribute.

## Colour classes

Use these as the suffix of `bg-`, `text-`, `border-`, `fill-`, `stroke-`, `ring-` or `outline-`. The CSS variable column is for custom CSS only.

| Class name | CSS variable | Use |
| --- | --- | --- |
| `canvas` | `--color-bg-canvas` | Page background |
| `surface` | `--color-bg-surface` | Cards, sheets, inputs |
| `subtle` | `--color-bg-subtle` | Wells, sidebars, table headers |
| `line` | `--color-border-default` | Decorative dividers only |
| `line-strong` | `--color-border-strong` | Control edges (3:1 or better) |
| `ink` | `--color-text-primary` | Main text |
| `ink-muted` | `--color-text-secondary` | Supporting text |
| `brand` | `--color-brand-primary` | Primary buttons, links, active items |
| `on-brand` | `--color-brand-on-primary` | Text and icons on `brand` |
| `brand-tint` | `--color-brand-subtle` | Active navigation, soft badges |
| `on-brand-tint` | `--color-brand-on-subtle` | Text on `brand-tint`; hover fill of a primary button |

Status colours come in four sets: `success`, `warning`, `error` and `info`. Each set has five classes. Replace `S` with the set name.

| Class name | CSS variable | Use |
| --- | --- | --- |
| `S-text` | `--color-S-fg` | Text and icons in that status |
| `S-tint` | `--color-S-bg-subtle` | Soft background |
| `S-line` | `--color-S-border` | Border |
| `S-fill` | `--color-S-solid` | Solid badge or button |
| `S-on-fill` | `--color-S-on-solid` | Text on `S-fill` |

Example: `border border-success-line bg-success-tint text-success-text`.

## Approved pairings

Only these pairings have been checked, in both themes. Use one of them, or ask.

- `ink` and `ink-muted` on `canvas`, `surface` and `subtle` (`ink-muted` is for supporting text, not for the main message).
- `brand` as text or icon on `canvas` and `surface`.
- `on-brand` on `brand`.
- `on-brand-tint` on `brand-tint`.
- `S-text` on `S-tint`, and `S-on-fill` on `S-fill`.
- `line-strong` as a control edge on `canvas` and `surface`.

## Hard constraints from the colour document

1. Never put white text on a warning fill. Use `text-warning-on-fill`.
2. Never use plum (`brand`) for destructive or error states. Use the `error` set.
3. Default form controls and focus rings use `line-strong` or `brand`, so they keep 3:1 against the canvas and surface.

## Sync and estimate states

Sync states reuse the status colours. Every one has an icon and a text label.

| State | Set | Label |
| --- | --- | --- |
| Saved on device | `info` | Saved on your phone |
| Waiting to sync | `warning` | Waiting to sync |
| Synced | `success` | Synced |
| Sync failed | `error` | Sync failed |
| Estimate | neutral: `bg-subtle`, `text-ink`, `border-line-strong` | ≈ Estimate |

The estimate marker is shown to every tier and always contains the word "Estimate".
