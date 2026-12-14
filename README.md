# Tasti.io demos

The page at [demo.tasti.io](https://demo.tasti.io) that lists every Tasti.io working demo: six jobs a multi-location restaurant operator does by hand today, each done properly end to end, open source, no sign-in.

[![Live](https://img.shields.io/badge/live-demo.tasti.io-0abab5)](https://demo.tasti.io)
[![CI](https://github.com/Tasti-io/demo-gallery/actions/workflows/ci.yml/badge.svg)](https://github.com/Tasti-io/demo-gallery/actions/workflows/ci.yml)
[![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6)](tsconfig.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-121615)](LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-dark.png">
  <img alt="demo.tasti.io: the headline 'Things that run.', six working demos, 1,271 unit tests, 108 browser checks, no sign-up, and the walkthrough video below" src="docs/media/hero-light.png">
</picture>

## The demos

All six run on Harbour & Co, an invented four-room restaurant group from [harbour-data](https://github.com/Tasti-io/harbour-data). Every money figure on the page is arithmetic on a stated assumption or a figure from the demo's own sample, and the page says so.

| Demo                          | Live                                                     | Source                                                                 | What it does                                                                                                                          |
| ----------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| The morning sheet             | [morning-sheet.tasti.io](https://morning-sheet.tasti.io) | [demo-morning-sheet](https://github.com/Tasti-io/demo-morning-sheet)   | Yesterday against each site's own normal, supplier prices per kilogram, and tomorrow's rota under BC rules, waiting for a manager.    |
| Avo                           | [avo.tasti.io](https://avo.tasti.io)                     | [demo-avo](https://github.com/Tasti-io/demo-avo)                       | One sentence becomes a website banner, an Instagram post and a Google update, and the agent checks the live page before it says done. |
| The invoice reader            | [invoices.tasti.io](https://invoices.tasti.io)           | [demo-invoice-reader](https://github.com/Tasti-io/demo-invoice-reader) | One supplier invoice in, a price per kilogram, litre or each beside every line out, reconciled to the printed subtotal.               |
| Where the delivery money went | [delivery.tasti.io](https://delivery.tasti.io)           | [demo-delivery-recon](https://github.com/Tasti-io/demo-delivery-recon) | DoorDash, Uber Eats and SkipTheDishes statements checked against the POS and the bank, order by order.                                |
| Price sync                    | [prices.tasti.io](https://prices.tasti.io)               | [demo-price-sync](https://github.com/Tasti-io/demo-price-sync)         | One price change across the till, the website and three apps, approved, sent, and looked at again.                                    |
| Tips, ready for payroll       | [tips.tasti.io](https://tips.tasti.io)                   | [demo-tips](https://github.com/Tasti-io/demo-tips)                     | A week of tips across four rooms, split to the cent by a written policy, signed off and explained to everyone.                        |

| Light                                               | Dark                                              | Phone                                                   |
| --------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------- |
| ![The six cards, light](docs/media/demos-light.png) | ![The six cards, dark](docs/media/demos-dark.png) | ![One card at 375 px](docs/media/mobile-card-light.png) |

<details>
<summary>"How they are built", in both themes</summary>

![How they are built: harbour-data feeding six demos, each a page, functions and a pure core, with the test counts](docs/media/built-light.png)

![How they are built, dark](docs/media/built-dark.png)

</details>

## How the system fits together

```mermaid
flowchart LR
  subgraph hd["harbour-data"]
    data["Harbour & Co<br/>rooms, menu, staff, rota"]
    tokens["ui/tokens.css<br/>Tasti Desk design tokens"]
  end

  subgraph demo["each demo (x6)"]
    ui["React + TS page<br/>Vite, static"] --> fn["api/*.ts<br/>Vercel functions, zod"]
    fn --> core["src/core<br/>pure, tested"]
  end

  hd -- "sync.mjs (vendored, drift checked in CI)" --> demo

  subgraph gallery["demo-gallery (this repo)"]
    json["demos.json<br/>zod schema"] --> render["src/render.tsx<br/>build-time render"]
    shots["docs/media captures"] -- "npm run shots" --> render
    render --> html["dist/index.html<br/>static, ~2 kB of JS"]
  end

  demo -- "README captures, test counts (npm run stats)" --> gallery
  tokens -. "same tokens" .-> gallery
  html --> site(["demo.tasti.io"])
```

The page is rendered once, at build time, from `demos.json`. Nothing on it is fetched at runtime: the card images are crops of each demo's own README captures, and the test counts are read from each demo's README (and optionally checked by running its Vitest) by a local script, then committed.

## Adding a demo

1. Build the demo to the [demo standard](https://github.com/Tasti-io/harbour-data) so it has `docs/media/*-light.png` and `*-dark.png` captures and a README with `Vitest: N tests` and `Playwright: N smoke tests` lines.
2. Add one object to `demos.json`:

   ```json
   {
     "slug": "stock",
     "title": "Stock count",
     "repo": "demo-stock",
     "url": "https://stock.tasti.io",
     "host": "stock.tasti.io",
     "blurb": "What it does, in two or three sentences.",
     "replaces": "The manual job it replaces",
     "time": "How long that job takes by hand",
     "point": "The one concrete sentence the demo proves",
     "figures": [{ "value": "$400", "basis": "The arithmetic or the sample this figure comes from." }],
     "model": "What a model does here, or None.",
     "modelRole": "none",
     "shot": { "light": "/shots/stock-light.webp", "dark": "/shots/stock-dark.webp", "alt": "What the capture shows" },
     "stats": { "unitTests": 1, "e2eTests": 1, "functions": 1 }
   }
   ```

   The schema in `src/data.ts` refuses a card that would ship broken: a non-https URL, a host that is not the URL's host, a repository outside `demo-*`, a duplicate, an unknown field, and any money figure in the card's words that `figures` does not explain.

3. Add a crop for it to `scripts/shots.ts`, then:

   ```bash
   npm run shots   # crops the demo's light and dark captures into public/shots/*.webp
   npm run stats   # refreshes every demo's test and function counts (add -- --run to run each Vitest)
   npm test && npm run e2e
   ```

Cards appear in file order. The diagram, the stats table and the hero totals follow automatically.

## Decisions

<details>
<summary>A static page rendered by React at build time, over a client-side React app or a hand-written page</summary>

We chose to write the page in React and TypeScript, like the demos, but render it once at build time (`vite build --ssr src/render.tsx`, then `scripts/prerender.ts` writes the markup into `dist/index.html`) and ship no framework to the browser. The only script is `src/client.ts`, about 1 kB gzipped: the theme toggle, the frosted top bar and the hero figures counting up. A client-side React app would have cost a bundle and a blank first paint for a page with nothing to compute; the old hand-written generator (`build.mjs` with string templates) could not share the demos' components, types or design. The result is full HTML on first byte, the same frame and tokens as the demos, and a plain static deploy.

</details>

<details>
<summary>Real captures from each demo's README, cropped, over fresh screenshots or artwork</summary>

We chose to crop each demo's own `docs/media` captures (which its `npm run media` takes from the running app) over taking new screenshots here, because the demos already maintain them in light and dark, and a gallery that photographs other sites would break whenever one of them is slow. A full 1180 px capture is unreadable in a 360 px card, so `scripts/shots.ts` keeps the left two thirds or so at 16:10 and writes 760 px WebP files of 15 to 26 kB. Artwork would be prettier and would quietly undercut the only claim the page makes, that these things run.

</details>

<details>
<summary>Every money figure carries its basis in the data, over trusting the copy</summary>

We chose to make `figures` part of the schema, so a dollar amount in a card's words fails the build unless it is listed with the arithmetic or sample it comes from, over leaving it to review. The figures are copied from the demos, not restated: price sync is about $1,108 (40,000 x 12 / 52 x 4% x 3 weeks), not the earlier $1,200; delivery is $400 a month at 1% of $40,000; the tips figures are the demo's invented sample week. A test also recomputes the price-sync and delivery arithmetic.

</details>

<details>
<summary>Test counts committed in demos.json, over fetching them at runtime or at deploy</summary>

We chose to keep the counts in `demos.json`, refreshed by `npm run stats` from sibling checkouts, over calling GitHub from the page or the Vercel build, because a page that lists demos should not fail or slow down when an API rate-limits it, and the build should not need five other repositories. `npm run stats -- --run` runs each demo's Vitest and fails if its README count is stale.

</details>

<details>
<summary>The walkthrough video waits to be asked</summary>

We chose `preload="none"` with a poster and controls, over the old muted autoplay loop, because a 4.6 MB clip that starts on arrival is the heaviest thing on the page and it has sound. It now costs nothing until someone presses play.

</details>

<details>
<summary>Indexable, over the old noindex</summary>

The previous page asked search engines not to index it. The demos are the public, open-source face of Tasti Desk, so the page now has a canonical URL, `robots.txt`, a sitemap and Open Graph tags with a real capture as the social card.

</details>

## Run it locally

Node 22 or newer.

```bash
npm ci
npm run dev       # http://localhost:4193, rendered on every request
npm run build     # dist/: static HTML, CSS, ~2 kB of JS, the captures and the video
npm run preview   # serve dist/ on http://localhost:4193
```

## Tests

```bash
npm run typecheck  # tsc, strict + noUncheckedIndexedAccess
npm run lint       # Biome
npm test           # Vitest: 40 tests
npm run e2e        # builds, then Playwright: 7 smoke tests x desktop 1440 px and phone 375 px
npm run media      # re-captures docs/media and public/og.png from the built page
```

What is covered:

- **Data** (`src/data.test.ts`): `demos.json` against the schema; for every demo the URL, host and source link, both captures present, every money figure explained and every explained figure used; no em dashes or emojis; the price-sync and delivery arithmetic recomputed; the totals. And the schema refusing each kind of broken card.
- **Render** (`src/render.test.tsx`): one card per demo in file order, each with its demo, source and both captures; the diagram and stats drawn from the same data; the video lazy and silent; text escaped.
- **End to end** (`e2e/smoke.spec.ts`): all six cards with the right titles and links, captures loading for the current theme, the top bar links, the theme toggle switching, swapping the captures and surviving a reload, the video not playing, the built section and footer, no sideways overflow at 375 px.

## Project layout

```
demos.json          one object per demo: the only place to add one
index.html          the shell: meta tags, the no-flash theme script, <!--app-->
src/
  data.ts           zod schema for demos.json, loadDemos(), totals()
  render.tsx        renders the page to static markup at build time
  client.ts         the only browser script: theme toggle, top bar, count-up
  app/              Page, DemoCard, Sections, Diagram (inline SVG), app.css
  ui/               tokens.css (vendored from harbour-data), fonts, Frame, Button, icons
scripts/
  prerender.ts      writes the rendered page into dist/index.html
  shots.ts          crops each demo's README captures into public/shots/*.webp
  stats.ts          refreshes test and function counts from the demo checkouts
public/
  shots/            two captures per card, light and dark
  media/            the walkthrough video and its poster
  og.png            the social card, a real capture
e2e/                Playwright smoke and media capture
docs/media/         README captures of this page
vercel.json         static build, security headers, caching
```

---

Part of the Tasti.io demos: [demo.tasti.io](https://demo.tasti.io) · [harbour-data](https://github.com/Tasti-io/harbour-data) · [Tasti Desk](https://desk.tasti.io)
