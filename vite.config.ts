/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * In dev, render the page on every request so an edit to demos.json or a component shows
 * on reload. The production build does the same once (scripts/prerender.ts).
 */
function prerenderInDev(): Plugin {
  return {
    name: "tasti:prerender-dev",
    apply: "serve",
    async transformIndexHtml(html, ctx) {
      const server = ctx.server;
      if (!server) return html;
      const mod = (await server.ssrLoadModule("/src/render.tsx")) as { render: () => string };
      return html.replace("<!--app-->", mod.render());
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), prerenderInDev()],
  server: { port: 4193 },
  preview: { port: 4193 },
  build: { target: "es2022" },
  test: {
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    environment: "node",
  },
});
