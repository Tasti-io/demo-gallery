/**
 * Card images from the demos' own README captures.
 *
 * Every demo repository keeps real captures of the running app in docs/media (made by its
 * `npm run media`). This crops one region of the light and the dark capture to 16:10 and
 * writes small WebP files to public/shots, so the gallery shows the product as it is,
 * never artwork. Run locally with the demo repositories checked out next to this one:
 *
 *   npm run shots              # reads docs/media in each sibling demo checkout
 *   npm run shots -- --root /path/to/checkouts
 *
 * The output is committed; the build does not need the other repositories.
 */
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

type Crop = {
  slug: string;
  repo: string;
  /** Capture name without the -light/-dark suffix. */
  capture: string;
  /** Where the crop starts, as shares of the capture's height and width. */
  top: number;
  left: number;
  /** How much of the capture's width to keep. A card is ~360 px wide, so a full 1180 px capture is unreadable. */
  width: number;
};

const CROPS: Crop[] = [
  { slug: "morning-sheet", repo: "demo-morning-sheet", capture: "tomorrow", top: 0, left: 0, width: 0.66 },
  { slug: "avo", repo: "demo-avo", capture: "verified", top: 0, left: 0, width: 0.58 },
  { slug: "invoices", repo: "demo-invoice-reader", capture: "results", top: 0, left: 0, width: 0.7 },
  { slug: "delivery", repo: "demo-delivery-recon", capture: "overview", top: 0, left: 0.04, width: 0.6 },
  // The sweep's first three lanes are green; the story is Uber Eats saying yes and not changing.
  { slug: "prices", repo: "demo-price-sync", capture: "sweep", top: 0.43, left: 0, width: 0.72 },
  { slug: "tips", repo: "demo-tips", capture: "week", top: 0, left: 0, width: 0.66 },
];

/** Output width: about 2x a card on a desktop, never upscaled. */
const WIDTH = 760;
const RATIO = 10 / 16;

const rootArg = process.argv.indexOf("--root");
const root = resolve(rootArg > -1 ? (process.argv[rootArg + 1] ?? "..") : "..");
const out = resolve("public/shots");
mkdirSync(out, { recursive: true });

for (const c of CROPS) {
  for (const theme of ["light", "dark"] as const) {
    const src = join(root, c.repo, "docs/media", `${c.capture}-${theme}.png`);
    const meta = await sharp(src).metadata();
    const fullW = meta.width ?? 0;
    const h = meta.height ?? 0;
    const w = Math.round(fullW * c.width);
    const left = Math.min(Math.round(fullW * c.left), fullW - w);
    const height = Math.min(Math.round(w * RATIO), h);
    const top = Math.min(Math.round(h * c.top), h - height);
    const file = join(out, `${c.slug}-${theme}.webp`);
    await sharp(src)
      .extract({ left, top, width: w, height })
      .resize({ width: WIDTH, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(file);
    console.log(`${file}  from ${c.repo}/docs/media/${c.capture}-${theme}.png @ ${top}px`);
  }
}
