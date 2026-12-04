#!/usr/bin/env node
// Market Watch design system audit.
// Usage: node scripts/audit-ui.mjs [paths...] [--strict]
// Scans .html, .ts, .css and .scss files for rules that break the design system.
// Errors fail the run. Warnings fail only with --strict.
// Silence a line with a comment containing: audit-ignore
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const roots = args.filter((a) => !a.startsWith('--'));
if (roots.length === 0) roots.push('src');

const TOKEN_MARK = 'Market Watch design tokens';
const EXTS = new Set(['.html', '.ts', '.css', '.scss']);
const SKIP_DIRS = new Set(['node_modules', 'dist', '.angular', '.git', 'coverage']);

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const UTIL = 'bg|text|border|ring|outline|fill|stroke|from|via|to|divide|decoration|accent|caret|shadow';
const LONG = 'bg-(?:canvas|surface|subtle)|border-(?:default|strong)|text-(?:primary|secondary)|brand-(?:primary|on-primary|subtle|on-subtle)|(?:success|warning|error|info)-(?:fg|bg-subtle|border|solid|on-solid)';

const rules = [
  { id: 'raw-colour', level: 'error', msg: 'Raw colour value. Use a token class or var(--color-...).',
    re: /(?<![\w&"'=/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/,
    skip: (l) => /href=|routerLink|fragment|url\(#/.test(l) },
  { id: 'palette-class', level: 'error', msg: 'Tailwind palette or white/black class. Use a token class from references/tokens.md.',
    re: new RegExp(`(?<![\\w-])(?:${UTIL})-(?:(?:${PALETTE})-\\d{2,3}|white|black)(?![\\w-])`) },
  { id: 'arbitrary-colour', level: 'error', msg: 'Arbitrary colour value. Use a token class.',
    re: new RegExp(`(?<![\\w-])(?:${UTIL})-\\[(?:#|rgb|hsl|oklch|color)`) },
  { id: 'dark-variant', level: 'error', msg: 'No dark: variants. Tokens change with the theme.',
    re: /(?:^|[\s"'`])(?:[a-z0-9-]+:)*dark:[\w![-]|prefers-color-scheme/ },
  { id: 'long-token-class', level: 'error', msg: 'Long token name used as a class. Use the short class name (for example bg-canvas).',
    re: new RegExp(`(?<![\\w-])(?:bg|text|border|ring|fill|stroke|outline)-(?:${LONG})(?![\\w-])`) },
  { id: 'focus-removed', level: 'error', msg: 'Focus outline removed. Keep the global focus ring.',
    re: /(?<![\w-])(?:[a-z-]+:)*outline-(?:none|hidden|0)(?![\w-])|outline\s*:\s*(?:none|0)\b/ },
  { id: 'pixel-font', level: 'error', msg: 'Font size outside the scale. Use text-sm, text-base, text-title or text-heading.',
    re: /(?<![\w-])text-(?:xs|\[\d+(?:\.\d+)?px\])(?![\w-])|font-size\s*:\s*\d+(?:\.\d+)?px/ },
  { id: 'duration', level: 'error', msg: 'Motion duration must be 100, 150 or 200ms.',
    re: /(?<![\w-])duration-(?!(?:100|150|200)(?![\w-]))[\w[\]-]+/ },
  { id: 'other-ui-library', level: 'error', msg: 'Other UI library. Use Angular Aria, the CDK and Tailwind; Material only for hard widgets.',
    re: /from\s+['"](?:primeng|ng-zorro-antd|@taiga-ui|@ng-bootstrap|ngx-bootstrap|bootstrap|@spartan-ng|@ionic)[^'"]*['"]/ },
  { id: 'small-target', level: 'warn', msg: 'Interactive element with a fixed height under 44px. Tap targets need min-h-11 or more.',
    re: /(?<![\w-])(?:min-)?(?:h|size)-(?:[1-9]|10)(?![\w-])/,
    only: (l) => /<button|<a[\s>]|\(click\)|role="button"/.test(l) },
  { id: 'price-numerals', level: 'warn', msg: 'Price shown without tabular-nums.',
    re: /\|\s*currency\b/,
    skip: (l) => /tabular-nums/.test(l) },
  { id: 'price-truncated', level: 'warn', msg: 'Truncation near a price. Prices are never truncated.',
    re: /(?<![\w-])(?:truncate|text-ellipsis|line-clamp-\d)(?![\w-])/,
    only: (l) => /currency|price|amount/i.test(l) },
  { id: 'material-import', level: 'warn', msg: 'Angular Material import. Allowed only for hard widgets such as a date picker.',
    re: /from\s+['"]@angular\/material[^'"]*['"]/ },
];

function* walk(p) {
  const s = statSync(p);
  if (s.isFile()) { if (EXTS.has(extname(p))) yield p; return; }
  for (const name of readdirSync(p)) {
    if (SKIP_DIRS.has(name)) continue;
    yield* walk(join(p, name));
  }
}

let errors = 0, warnings = 0, files = 0;
for (const root of roots) {
  for (const file of walk(root)) {
    const text = readFileSync(file, 'utf8');
    if (text.includes(TOKEN_MARK)) continue; // the token file itself
    files++;
    const isMaterialTheme = file.endsWith('material-theme.scss');
    text.split('\n').forEach((line, i) => {
      if (line.includes('audit-ignore')) return;
      for (const r of rules) {
        if (isMaterialTheme && (r.id === 'raw-colour' || r.id === 'material-import')) continue;
        if (r.only && !r.only(line)) continue;
        if (r.skip && r.skip(line)) continue;
        if (r.re.test(line)) {
          console.log(`${file}:${i + 1}  ${r.level.toUpperCase()}  [${r.id}]  ${r.msg}`);
          if (r.level === 'error') errors++;
          else warnings++;
        }
      }
    });
  }
}
console.log(`\nChecked ${files} file(s): ${errors} error(s), ${warnings} warning(s).`);
process.exit(errors > 0 || (strict && warnings > 0) ? 1 : 0);