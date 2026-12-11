# Design System Colour Direction: Plum / Berry & Warm Neutrals

## Agent Preamble & Scope Boundary

> **Scope Notice:** This document defines the **complete colour direction ONLY** for the design system. Apply these tokens, contrast rules, and semantic mappings exclusively to colour styling. Do **not** infer or alter typography, spacing, layout, elevation, motion, or component architecture from this specification.

---

## 1. Strategic Colour Direction

* **Palette Identity:** Plum / Berry & Warm Neutrals.
* **Accessibility Target:** Strict WCAG 2.1 AA minimum across all pairings (`≥ 4.5:1` for text, `≥ 3:1` for UI boundaries and focus indicators).
* **Hierarchy Principle:** Warm alabaster and greige neutrals form 90% of the visual field. A single Plum-Berry accent carries brand identity, primary actions, and active states.
* **Semantic Separation:** Status colours use warm-harmonized hues kept distinct from Plum-Berry (`331°` hue) so alerts never collide with brand elements.

---

## 2. Core Brand, Neutral & Surface Tokens

| Token Role | Light Mode | Dark Mode | Pairing & Contrast Rule |
| :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#FAF9F6` | `#181617` | Primary application background |
| `--color-bg-surface` | `#FFFFFF` | `#232022` | Elevated cards and containers |
| `--color-bg-subtle` | `#F0EDE6` | `#2E2A27` | Secondary wells, sidebars, table headers |
| `--color-border-default` | `#DDD6CF` | `#403A36` | Standard dividers and container outlines |
| `--color-border-strong` | `#8C847E` | `#8E8680` | Interactive input borders (`≥ 3:1` on canvas) |
| `--color-text-primary` | `#1F1D1E` | `#F5F2F0` | Primary copy (`> 13:1` AAA on canvas/surface) |
| `--color-text-secondary` | `#5C5759` | `#B5AEB1` | Supporting copy (`> 5.5:1` AA on canvas/surface) |
| `--color-brand-primary` | `#752149` | `#E89BC0` | Primary actions, active links, focus rings |
| `--color-brand-on-primary` | `#FFFFFF` | `#181617` | Text/icons on `--color-brand-primary` (`> 7.5:1` AAA) |
| `--color-brand-subtle` | `#F3E7ED` | `#3B2831` | Active nav backgrounds and subtle badges |
| `--color-brand-on-subtle` | `#5E1839` | `#F5B8D5` | Text/icons on `--color-brand-subtle` (`> 8.0:1` AAA) |

---

## 3. Semantic Status Tokens

| Status | Mode | `--color-*-fg` | `--color-*-bg-subtle` | `--color-*-border` | `--color-*-solid` | `--color-*-on-solid` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Success** | Light | `#1B5E3A` | `#EBF5EF` | `#A7D3BA` | `#1E6B43` | `#FFFFFF` |
| **Success** | Dark | `#7AD6A3` | `#192B22` | `#2D5440` | `#68C793` | `#181617` |
| **Warning** | Light | `#7A4805` | `#FDF3E3` | `#E8C48E` | `#F5B841` | `#1F1D1E` |
| **Warning** | Dark | `#F6C56B` | `#2E2415` | `#5C4623` | `#F0B954` | `#181617` |
| **Error** | Light | `#9E1C24` | `#FCECED` | `#EAB3B6` | `#B4232C` | `#FFFFFF` |
| **Error** | Dark | `#F48C92` | `#301A1C` | `#632F33` | `#E8747B` | `#181617` |
| **Info** | Light | `#1D4F7A` | `#EBF3FA` | `#ACC9E4` | `#235D8F` | `#FFFFFF` |
| **Info** | Dark | `#85C1F2` | `#192633` | `#2C4966` | `#74B4E8` | `#181617` |

---

## 4. Implementation Token Sheet (CSS Custom Properties)

```css
:root {
  /* Neutrals & Surfaces */
  --color-bg-canvas: #faf9f6;
  --color-bg-surface: #ffffff;
  --color-bg-subtle: #f0ede6;
  --color-border-default: #ddd6cf;
  --color-border-strong: #8c847e;

  /* Typography Ink */
  --color-text-primary: #1f1d1e;
  --color-text-secondary: #5c5759;

  /* Brand Accent (Plum / Berry) */
  --color-brand-primary: #752149;
  --color-brand-on-primary: #ffffff;
  --color-brand-subtle: #f3e7ed;
  --color-brand-on-subtle: #5e1839;

  /* Semantic: Success */
  --color-success-fg: #1b5e3a;
  --color-success-bg-subtle: #ebf5ef;
  --color-success-border: #a7d3ba;
  --color-success-solid: #1e6b43;
  --color-success-on-solid: #ffffff;

  /* Semantic: Warning */
  --color-warning-fg: #7a4805;
  --color-warning-bg-subtle: #fdf3e3;
  --color-warning-border: #e8c48e;
  --color-warning-solid: #f5b841;
  --color-warning-on-solid: #1f1d1e;

  /* Semantic: Error */
  --color-error-fg: #9e1c24;
  --color-error-bg-subtle: #fceced;
  --color-error-border: #eab3b6;
  --color-error-solid: #b4232c;
  --color-error-on-solid: #ffffff;

  /* Semantic: Info */
  --color-info-fg: #1d4f7a;
  --color-info-bg-subtle: #ebf3fa;
  --color-info-border: #acc9e4;
  --color-info-solid: #235d8f;
  --color-info-on-solid: #ffffff;
}

[data-theme="dark"] {
  /* Neutrals & Surfaces */
  --color-bg-canvas: #181617;
  --color-bg-surface: #232022;
  --color-bg-subtle: #2e2a27;
  --color-border-default: #403a36;
  --color-border-strong: #8e8680;

  /* Typography Ink */
  --color-text-primary: #f5f2f0;
  --color-text-secondary: #b5aeb1;

  /* Brand Accent (Soft Berry) */
  --color-brand-primary: #e89bc0;
  --color-brand-on-primary: #181617;
  --color-brand-subtle: #3b2831;
  --color-brand-on-subtle: #f5b8d5;

  /* Semantic: Success */
  --color-success-fg: #7ad6a3;
  --color-success-bg-subtle: #192b22;
  --color-success-border: #2d5440;
  --color-success-solid: #68c793;
  --color-success-on-solid: #181617;

  /* Semantic: Warning */
  --color-warning-fg: #f6c56b;
  --color-warning-bg-subtle: #2e2415;
  --color-warning-border: #5c4623;
  --color-warning-solid: #f0b954;
  --color-warning-on-solid: #181617;

  /* Semantic: Error */
  --color-error-fg: #f48c92;
  --color-error-bg-subtle: #301a1c;
  --color-error-border: #632f33;
  --color-error-solid: #e8747b;
  --color-error-on-solid: #181617;

  /* Semantic: Info */
  --color-info-fg: #85c1f2;
  --color-info-bg-subtle: #192633;
  --color-info-border: #2c4966;
  --color-info-solid: #74b4e8;
  --color-info-on-solid: #181617;
}
```

---

## 5. Strict Colour Constraints

1. **Never pair white text with Warning solid fills:** Always use `--color-warning-on-solid` (`#1F1D1E` / `#181617`).
2. **Never use Plum-Berry for destructive or error states:** Always use `--color-error-*` tokens (`#9E1C24` / `#B4232C` in light mode; `#F48C92` / `#E8747B` in dark mode).
3. **Interactive Boundaries:** Default form controls and focus rings must use `--color-border-strong` or `--color-brand-primary` to guarantee `≥ 3:1` non-text contrast against `--color-bg-canvas` and `--color-bg-surface`.
