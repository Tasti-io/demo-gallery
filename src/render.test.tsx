import { describe, expect, it } from "vitest";
import { loadDemos, sourceUrl } from "./data";
import { render } from "./render";

const html = render();
const demos = loadDemos();

describe("render()", () => {
  it("draws one card per demo, in file order", () => {
    const slugs = [...html.matchAll(/data-slug="([^"]+)"/g)].map((m) => m[1]);
    expect(slugs).toEqual(demos.map((d) => d.slug));
  });

  it.each(demos.map((d) => [d.slug, d] as const))("%s: links to the demo and its source", (_s, d) => {
    expect(html).toContain(`href="${d.url}"`);
    expect(html).toContain(`href="${sourceUrl(d)}"`);
    expect(html).toContain(`src="${d.shot.light}"`);
    expect(html).toContain(`src="${d.shot.dark}"`);
  });

  it("draws the diagram and the stats from the same data", () => {
    expect(html).toContain('data-testid="diagram"');
    expect(html).toContain("1,271");
    for (const d of demos) expect(html).toContain(d.repo);
  });

  it("keeps the walkthrough video lazy and silent until asked", () => {
    const video = html.match(/<video[^>]*>/)?.[0] ?? "";
    expect(video).toContain('preload="none"');
    expect(video).not.toContain("autoplay");
    expect(html).toContain('src="/media/avo-timothys.mp4"');
  });

  it("escapes text from demos.json", () => {
    expect(html).not.toContain("Harbour & Co,");
    expect(html).toContain("Harbour &amp; Co");
  });
});
