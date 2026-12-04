# Market Watch design system: foundations proposal

Date: 2026-04-2026

This proposal covers foundations only: tokens, themes, type, spacing,
shape, motion and accessibility. It does not design features. The
confirmation flow is the benchmark everything here is measured against:
check the item, enter the price or accept the expected one, submit, in two
clicks, offline first.

## 1. Principles

1. **Fast with one hand.** Primary actions sit in the lower half of the
   screen and are large. This saves a thumb stretch in a crowded market.
2. **One look, layered tokens.** Regular and student users share one look.
   Tokens are layered so an NBS context can be added later without
   rebuilding components.
3. **Nothing makes anyone wait.** Motion is short and never blocks an
   action. The interface responds first and syncs later.
4. **Accessible by default.** WCAG 2.2 AA everywhere, in both themes. Fixing
   access late costs far more than building it in.

## 2. Token layers

Components never use raw values. They use meaning tokens, so a theme or
density change happens in one place.

| Layer | Holds | Example |
| --- | --- | --- |
| Raw values | The actual colours, sizes and durations | `#752149`, `16px` |
| Meaning | What a value is for | `--color-brand-primary`, `--space-4` |
| Component use | Where a meaning is applied | A primary button uses `brand-primary` |

The colour document already supplies the meaning layer for colour. This
proposal adds meaning tokens for type, space, size, shape and motion.

## 3. Colour

The `01 Colour Direction` document is the source of truth. This proposal
adopts its tokens, status colours and contrast rules unchanged. Its
contrast figures were checked and hold in both themes. Three notes:

- **Divider colour is decorative only.** `--color-border-default` measures
  about 1.4:1 against the canvas, so it must never mark a form control. The
  document already requires `--color-border-strong` there, and this
  proposal makes that a rule.
- **Standard wording.** The document cites WCAG 2.1 AA. Our standard is 2.2
  AA. The colour rules are the same in both, so only the wording changes.
- **Logo.** The plum and its light tint must work as two colours and as one,
  at favicon size, and on dark backgrounds, with the lighter colour sitting
  inside the darker shape. The logo's visual design is out of scope.

**Sync and estimate states.** Sync states reuse the existing status colours,
so no new colours are needed. Patterns are reserved for later, when sync is
designed.

| Meaning | Colour set | Never colour alone |
| --- | --- | --- |
| Saved on device | Info | Always an icon and a text label |
| Waiting to sync | Warning | Always an icon and a text label |
| Synced | Success | Always an icon and a text label |
| Sync failed | Error | Always an icon and a text label |
| Estimate | Neutral subtle surface | Always the word "estimate" |

The estimate marker is shown to every tier and never relies on colour, so
it reads the same for everyone, including in sunlight.

## 4. Themes and wiring

Light and dark, using the colour document's `[data-theme="dark"]` approach.
First load follows the device setting, and a person's own choice overrides
it. The theme is applied before the first paint to avoid a flash. High
contrast is left for later.

The project uses Tailwind 4.1.12, which allows the tokens to be wired
simply:

- **`src/styles.css`** holds the colour document's custom properties (light
  in `:root`, dark under `[data-theme="dark"]`) and the new type, space,
  size, shape and motion tokens. An `@theme inline` block exposes them as
  Tailwind utilities with short names, such as `bg-canvas`, which point at
  the meaning tokens.
- **`.postcssrc.json`** already loads the Tailwind plugin and needs no
  change.
- **`src/material-theme.scss`** stays for Angular Material and maps the
  tokens onto Material's own, for hard widgets only.

Because the token values change with the theme, components use only meaning
tokens and need no `dark:` variants. That keeps both themes in step and
removes a common source of one-theme-only bugs.

## 5. Type

- **Language needs.** Yoruba, Igbo and Hausa need characters such as ẹ, ọ,
  ṣ, ị, ụ, ɓ, ɗ and ƙ, with tone marks. The naira sign (₦) must render
  correctly. Missing glyphs fall back to another font and look broken.
- **Numbers.** Prices are the product, so the font needs tabular figures
  that line up in columns.
- **Delivery.** One variable font, self-hosted and subset, with a real
  fallback stack. This keeps the first load light on slow data.
- **Font choice.** Deferred. Any font adopted must first pass a glyph and
  numeral check against the needs above.
- **Starting scale.** Body 16px (smaller text in inputs makes some phones
  zoom), small 14px, price emphasis 20 to 24px, headings 22 and 28px. Sizes
  use `rem` so a person's text-size setting is respected.

## 6. Space, size and shape

- **Space.** A 4px base grid.
- **Targets.** At least 44px for any tappable control, above the AA minimum
  of 24px, and 48px high for primary actions.
- **Shape.** A small radius scale (small, medium, large, full), with values
  chosen to suit the plum identity.
- **Text growth.** Layouts must allow text to grow by about a third without
  clipping, and prices are never truncated.

## 7. Motion

Durations are tokens, short (about 100 to 200ms) and used only to explain a
change. Nothing waits on the server. `prefers-reduced-motion` turns motion
off. The Material 3 Expressive style of shape morphing is not adopted.

## 8. Components

The agreed base is Angular Aria for behaviour, the CDK for overlays and
dialogs, and Tailwind for styling, with Angular Material only for hard
widgets such as a date picker.

Components are built only when a screen needs them, and a component moves
to shared `ui/` only when two unrelated features need it. This keeps the
system small and stops unused parts from drifting out of date.

## 9. Accessibility checklist (WCAG 2.2 AA)

- Text contrast 4.5:1, and 3:1 for large text, icons and control boundaries.
- Visible focus on every control, never hidden behind a sticky bar.
- Targets of at least 44px, with no action that needs dragging alone.
- Meaning never carried by colour alone.
- Status changes announced to screen readers.
- No sign-in step that depends on solving a puzzle or retyping data.
- Motion honours `prefers-reduced-motion`.
- Text scales with the person's setting.

## 10. Conclusion

These foundations give Market Watch one plum-led look that works in light
and dark, holds to WCAG 2.2 AA, and serves the confirmation flow first:
large, reachable controls, clear prices and no waiting. Layered tokens keep
colour, type, space and motion changeable in one place, and leave room for
an NBS context later without a rebuild. The component approach keeps
ownership of markup and styling in the project, with Material reserved for
the few widgets that cost more to rebuild than to keep.
