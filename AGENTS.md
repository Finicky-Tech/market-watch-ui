# AGENTS.md

Frontend for Market Watch, built with Angular 22 and Tailwind CSS 4.1. Write functional, maintainable, performant and accessible code that follows Angular and TypeScript best practices.

## TypeScript

- Use strict type checking.
- Prefer type inference when the type is obvious.
- Avoid the `any` type. Use `unknown` when the type is uncertain.

## Angular

- Always use standalone components over NgModules.
- Do NOT set `standalone: true` inside Angular decorators. It is the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Implement lazy loading for feature routes.
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead.
- Use `NgOptimizedImage` for all static images. It does not work for inline base64 images.

## Components

- Keep components small and focused on a single responsibility.
- Use `input()` and `output()` functions instead of decorators.
- Prefer inline templates for small components. When using external templates or styles, use paths relative to the component TS file.
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access and schema-based validation. When not using Signal Forms, prefer Reactive forms over Template-driven ones.
- Do NOT use `ngClass`. Use `class` bindings instead.
- Do NOT use `ngStyle`. Use `style` bindings instead.

## State management

- Use signals for state, and `computed()` for derived state.
- Keep state transformations pure and predictable.
- Do NOT use `mutate` on signals. Use `update` or `set` instead.

## Templates

- Keep templates simple and avoid complex logic.
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor` and `*ngSwitch`.
- Use the async pipe to handle observables.
- Do not assume globals such as `new Date()` are available in templates.

## Services

- Design services around a single responsibility.
- Prefer the `@Service` decorator for new singleton services (Angular v22+). Keep `@Injectable` when you need a non-root scope, provider keys such as `useClass`, or constructor injection.
- Use the `inject()` function instead of constructor injection.

## Accessibility

- All UI MUST pass every AXE check.
- All UI MUST meet WCAG 2.2 AA minimums, including focus management, colour contrast and ARIA attributes.

## UI and design system

Every UI change MUST follow the Market Watch design system.

- Before creating or changing any component, template, style or Tailwind class, load the `market-watch-design-system` skill and follow it. If your tool cannot load skills, apply the rules below and keep to the existing patterns in the repo.
- Colours come only from token classes (`bg-canvas`, `text-ink`, `border-line-strong`). Never use hex, `rgb()`, Tailwind palette classes (`bg-red-500`, `text-gray-700`), `bg-white` or `bg-black`.
- Do NOT use `dark:` variants. The tokens change with the theme.
- Text on a fill uses that fill's paired token. Never use white text on a warning fill. Never use the plum brand colour for errors.
- Control edges use `border-line-strong`. `border-line` is for decorative dividers only.
- Tap targets are at least 44px (`min-h-11`), and primary actions are 48px (`min-h-12`).
- Never rely on colour alone. Status, sync and estimate states always carry an icon and a text label.
- Never remove focus outlines.
- Use the 4px spacing grid, `rem` text sizes and the type scale in the skill. Use only `duration-100`, `duration-150` or `duration-200`, and honour reduced motion.
- Prices use `tabular-nums` and the ₦ sign, and are never truncated.
- Build behaviour with Angular Aria and the CDK. Use Angular Material only for hard widgets such as a date picker. Do NOT add any other UI library.
- If the design system lacks a token or pattern you need, use the closest existing one and tell the user what is missing. Do not invent values.

## Before you finish

- For any UI change, run the audit script in the `market-watch-design-system` skill against `src`, and fix every error.
- Run the lint and test scripts defined in `package.json`, and fix failures.
