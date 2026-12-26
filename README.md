# Experience Vision Creations (EVC) website

The [evcng.com](https://www.evcng.com) site rebuilt from Framer as a Next.js app in TypeScript. No Framer runtime is used.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Server environment variables are listed in `.env.example`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/app/` | One folder per page, plus the API routes |
| `src/sections/<page>/` | The content of each page, one component per section (`shared/` is used by several pages) |
| `src/components/motion/` | Animations: reveals, scroll effects, ticker, slideshow and so on |
| `src/components/site/` | Navigation, footer, forms, images, tabs, flip cards |
| `src/styles/` | Stylesheets |
| `public/images`, `public/assets` | Images and fonts |

## Editing

Change text in the file under `src/sections/<page>/`. The same text can appear more than once in a file, once per screen size, so change every copy.

`tools/convert` produced the sections, pages and most styles from a capture of the Framer site. **Running it again overwrites hand edits**, so treat `src/` as the source from now on.

## Checks

```bash
npm run typecheck
npm run lint
npm run test:unit
npm run build
npm run test:e2e
```

`tools/parity` compares a running build with the live site: `capture` and `compare` for layout and text, `pixels` for screenshots, `scroll` for scroll effects and `interact` for menus and clicks. They need the live site to still be online.

## Old static copy

The `.html` files at the root, their folders, `public/sites/` and `server.js` are the earlier static copy of the Framer site. The Next.js app does not use the HTML files. `vercel.json` builds the Next.js app, but `netlify.toml` still publishes the repository root, so update it before deploying to Netlify.

## Light, dark and Christmas

The button at the bottom right switches Light, Dark or System. From 1 December to 6 January (Lagos time) it also holds the Christmas switches. Set `NEXT_PUBLIC_SEASONAL_THEME=off` to disable the season.

Dark colours are generated into `src/styles/dark.css`. After adding new colours, run `node tools/theme/darken.mjs`.
