/**
 * Writes the rendered page into the built index.html, in place of <!--app-->.
 * Runs after `vite build --ssr src/render.tsx --outDir .ssr` and `vite build`.
 */
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const file = resolve("dist/index.html");
const html = readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("dist/index.html has no <!--app--> placeholder");

const { render } = (await import(pathToFileURL(resolve(".ssr/render.js")).href)) as { render: () => string };
writeFileSync(file, html.replace("<!--app-->", render()));
rmSync(resolve(".ssr"), { recursive: true, force: true });
console.log("prerendered dist/index.html");
