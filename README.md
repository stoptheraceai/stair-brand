# stair-brand

Brand assets for Stop The AI Race (STAIR): design tokens, fonts, logos and the style guide. One versioned source that the main site ([stair-site](https://github.com/stoptheraceai/stair-site)), [STAIR Admin](https://github.com/stoptheraceai/stair-admin) and anything else build on.

Style guide: [`guide/index.html`](guide/index.html). Run `bun run guide` and open http://localhost:4400/guide/.

## What's here

```
tokens/tokens.json   source of truth: colors, fonts, type scale, spacing, radii, dark/light roles
dist/tokens.css      --stair-* CSS variables (generated)
dist/fonts.css       @font-face rules pointing at ../fonts (generated)
dist/tokens.js       the same values for JS/TS, with types (generated)
fonts/               Outfit, Libre Baskerville, IBM Plex Mono, Barlow Condensed: latin woff2 + OFL
logos/raster/        the spray-paint logo (PNG, AVIF) and icon sizes
logos/svg/           vector redraw: stacked and line wordmarks, the "AI" mark (generated)
guide/               the style guide page
scripts/build.ts     tokens.json + @fontsource → dist/, fonts/, logos/svg/
```

Generated files are committed, so installing from GitHub or loading from jsDelivr needs no build.

## Use it

Bun projects (stair-site, stair-admin) install a tagged version:

```bash
bun add github:stoptheraceai/stair-brand#v0.1.0
```

```css
@import '@stair/brand/fonts.css';
@import '@stair/brand/tokens.css';

.button { background: var(--stair-accent); font-family: var(--stair-font-mono); }
```

```ts
import { brand } from '@stair/brand';
brand.color.red; // '#d62828'
```

Logos and fonts resolve as `@stair/brand/logos/svg/mark-paper.svg` and `@stair/brand/fonts/...`.

Plain HTML pages, emails and anything without a bundler load a tag from jsDelivr:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/stoptheraceai/stair-brand@v0.1.0/dist/fonts.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/stoptheraceai/stair-brand@v0.1.0/dist/tokens.css">
```

Email clients don't load web fonts or SVG reliably: use the PNGs in `logos/raster/` there.

### Tokens

Every variable is prefixed `--stair-`. Raw palette: `--stair-black`, `--stair-paper`, `--stair-red`, … Semantic roles switch with the surface:

| Role | Dark (default) | Light (`data-stair-theme="light"` or `.stair-light`) |
|---|---|---|
| `--stair-bg` | black | paper |
| `--stair-fg` | paper | black |
| `--stair-muted` | gray | gray-dark |
| `--stair-line` | paper at 18% | black at 14% |
| `--stair-accent` | red | red |
| `--stair-accent-hover` / `--stair-accent-text` | red-bright | red-dark |

## Change it

1. Edit `tokens/tokens.json` (or `scripts/build.ts` for fonts and logos).
2. `bun install && bun run build`, then check `bun run guide`.
3. Add a line to `CHANGELOG.md`, bump `version` in `package.json`, commit.
4. Tag and push: `git tag v0.2.0 && git push origin main v0.2.0`.
5. Bump consumers: `bun add github:stoptheraceai/stair-brand#v0.2.0` in stair-site and stair-admin.

Never move or delete a tag once pushed: jsDelivr and lockfiles cache tags permanently. Breaking renames of tokens get a minor bump while we're at 0.x, a major bump after 1.0.

To try changes in a consumer before tagging: `bun link` here, then `bun link @stair/brand` in the consumer. Undo with `bun add github:stoptheraceai/stair-brand#<tag>`.

CI rebuilds on every push and fails if the committed `dist/`, `fonts/` or `logos/` are stale, or if any file is over 300 KB.

## License

Code is MIT. Logos are © Stop The AI Race, usable to refer to us per the guide. Fonts are OFL. See [LICENSE](LICENSE).
