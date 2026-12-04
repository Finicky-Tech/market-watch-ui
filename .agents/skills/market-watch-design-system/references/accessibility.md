# Accessibility checklist

Contents: before finishing, forms, status and sync, motion and text. The standard is WCAG 2.2 AA in both themes.

## Before you finish any UI task

- [ ] Light and dark both look right (set `data-theme` on `<html>`).
- [ ] Layout holds at 360px wide, with no sideways scrolling of the page.
- [ ] Layout holds at 150% text size.
- [ ] Every control can be reached and used by keyboard, and the focus ring is visible and not hidden behind a sticky bar.
- [ ] Tap targets are at least 44px, with no action that needs dragging alone.
- [ ] Text contrast is 4.5:1 (3:1 for large text, icons and control edges). Using the approved pairings in `tokens.md` satisfies this.
- [ ] The audit script is clean.
- [ ] The project's axe checks pass, as `AGENTS.md` requires.

## Forms

- Every input has a visible label tied to it with `for` and `id`.
- Errors are text with an icon, linked with `aria-describedby`, and say how to fix the problem.
- Do not ask people to retype data they already gave, and do not add puzzle or memory tests to sign-in.

## Status and sync

- Every status or sync state has an icon and a text label.
- States that appear after load are announced with `role="status"` (or `role="alert"` for failures that block the person).
- Icons that repeat a label use `aria-hidden="true"`.

## Motion and text

- Transitions have `motion-reduce:transition-none`.
- Sizes are in `rem`. No pixel font sizes.
- Plain English labels. Active voice. No jargon.
