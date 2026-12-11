# Recipes

Contents: buttons, input, card, status tile, sync chip, price row, bottom action bar, building new elements.

These are class patterns, taken from the approved style guide (`assets/style-guide.html`). They show how an element is styled. Build a component only when a screen needs it. Where a pattern already exists in the repo, reuse it.

All interactive elements get the global focus ring for free. Do not add focus styles of your own.

## Primary button

```html
<button type="button" class="min-h-12 rounded-md bg-brand px-4 font-semibold text-on-brand transition-colors duration-150 hover:bg-on-brand-tint disabled:opacity-60 motion-reduce:transition-none">
  Save
</button>
```

## Secondary button

```html
<button type="button" class="min-h-11 rounded-md border border-line-strong bg-surface px-4 font-semibold text-ink transition-colors duration-150 disabled:opacity-60 motion-reduce:transition-none">
  Cancel
</button>
```

A button's label says what it does ("Confirm what you paid"). The width grows with the label.

## Text input

Always pair an input with a visible label. Keep the text at 16px or larger so phones do not zoom.

```html
<label for="price" class="block font-semibold text-ink">Price paid</label>
<input id="price" type="text" inputmode="decimal" class="min-h-11 w-full rounded-md border-2 border-line-strong bg-surface px-3 text-base text-ink placeholder:text-ink-muted" />
```

Error state: swap the border for `border-error-fill`, and add a message below with an icon: `<p class="flex items-center gap-2 text-error-text">…</p>`. Link the message to the input with `aria-describedby`.

## Card

```html
<div class="rounded-lg border border-line bg-surface p-4">…</div>
```

## Status tile

Replace `success` with `warning`, `error` or `info`. Include a title and a sentence.

```html
<div class="rounded-md border border-success-line bg-success-tint p-4 text-success-text">
  <p class="font-semibold">Saved</p>
  <p>Your price is on the list.</p>
</div>
```

## Sync chip and estimate marker

Chips carry an icon and a label. Icons use `currentColor` and are hidden from screen readers because the label says the same thing.

```html
<span class="inline-flex min-h-11 items-center gap-2 rounded-full border border-warning-line bg-warning-tint px-4 font-semibold text-warning-text">
  <svg aria-hidden="true" class="size-5 fill-none stroke-current stroke-2">…</svg>
  Waiting to sync
</span>
```

Estimate marker (neutral, always with the word):

```html
<span class="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-subtle px-4 font-semibold text-ink">≈ Estimate</span>
```

Status changes that appear after load are announced with `role="status"` on the container.

## Price row

Use Angular's currency pipe and check that it renders the ₦ sign. Never format prices by hand.

```html
<div class="flex items-baseline justify-between gap-6">
  <span class="text-ink">Tomatoes</span>
  <span class="text-title font-bold tabular-nums text-ink">{{ amount | currency: 'NGN' : 'symbol-narrow' }}</span>
</div>
```

Never truncate a price (`truncate` and `text-ellipsis` are not allowed on it).

## Bottom action bar

Primary actions sit in the lower half of the screen.

```html
<div class="sticky bottom-0 border-t border-line bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
  <button type="button" class="min-h-12 w-full rounded-md bg-brand px-4 font-semibold text-on-brand">Continue</button>
</div>
```

## Building something new

1. Find the closest recipe above and reuse its tokens, radius, targets and states.
2. Check every colour pair against `tokens.md`.
3. Give it an icon and a label wherever it shows a state.
4. Run the audit, then read `accessibility.md`.
