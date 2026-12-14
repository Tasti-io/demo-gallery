/**
 * Build-time render. `npm run build` bundles this for Node (vite build --ssr), and
 * scripts/prerender.ts calls it and writes the markup into dist/index.html. The page
 * ships as static HTML with no framework on the client.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { Page } from "./app/Page";
import { loadDemos } from "./data";

export function render(): string {
  return renderToStaticMarkup(<Page demos={loadDemos()} />);
}
