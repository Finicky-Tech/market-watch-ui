# Type, space, shape and motion

Contents: type scale, numerals and characters, space and targets, shape, motion, long text.

## Type

The font is not chosen yet. Keep the system font stack and do not import a web font. When one is chosen it must show Yoruba, Igbo and Hausa characters (ẹ ọ ṣ ị ụ ɓ ɗ ƙ, with tone marks) and ₦ without falling back, and must have tabular figures.

| Use | Class | Size |
| --- | --- | --- |
| Heading | `text-heading font-bold` | 28px |
| Title and price emphasis | `text-title font-bold` | 22px |
| Body | `text-base` | 16px |
| Small, hints, dates | `text-sm` | 14px |

- Do not use `text-xs` or any pixel font size. Sizes are in `rem` so a person's text-size setting is respected.
- Prices add `tabular-nums` so figures line up in columns.

## Space and targets

- Use Tailwind's spacing scale on the 4px grid. The values in use are 1, 2, 3, 4, 6, 8 and 12 (4, 8, 12, 16, 24, 32 and 48px), for example `p-4` or `gap-3`.
- Any tappable control is at least `min-h-11` (44px). Primary actions are `min-h-12` (48px). The AA minimum of 24px is not enough here.
- Do not use hover as the only way to reveal something. Touch has no hover.
- Mobile first: write the phone layout, then widen with `sm:`, `md:` and `lg:`.

## Shape

`rounded-sm` (6px), `rounded-md` (10px), `rounded-lg` (16px) and `rounded-full`. Inputs and buttons use `rounded-md`, cards use `rounded-lg`, chips use `rounded-full`.

## Motion

- Durations are `duration-100`, `duration-150` and `duration-200`. Use them only to explain a change.
- Add `motion-reduce:transition-none` to transitions. The token file also turns motion off globally for people who ask.
- Nothing waits on the server. The interface responds first and syncs later.
- Do not adopt shape-morphing or bouncy motion.

## Long text

Other languages run longer. Layouts must let text grow by about a third without clipping.

- No fixed widths or heights on text containers. Use `min-h-*`, padding and wrapping.
- Do not truncate labels or prices.
- Check at 150% text size.
