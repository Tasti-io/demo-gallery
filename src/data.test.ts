import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import raw from "../demos.json" with { type: "json" };
import { type Demo, DemosSchema, loadDemos, MONEY, sourceUrl, totals } from "./data";

const demos = loadDemos();
const clone = (): Demo[] => structuredClone(raw) as Demo[];
const issues = (input: unknown) => {
  const r = DemosSchema.safeParse(input);
  return r.success ? [] : r.error.issues.map((i) => i.message);
};

describe("demos.json", () => {
  it("parses against the schema", () => {
    expect(demos.length).toBe(6);
  });

  it.each(demos.map((d) => [d.slug, d] as const))("%s: url, host and source are valid", (_slug, d) => {
    const url = new URL(d.url);
    expect(url.protocol).toBe("https:");
    expect(url.host).toBe(d.host);
    expect(d.host).toMatch(/\.tasti\.io$/);
    expect(sourceUrl(d)).toBe(`https://github.com/Tasti-io/${d.repo}`);
    expect(new URL(sourceUrl(d)).pathname.split("/").filter(Boolean)).toEqual(["Tasti-io", d.repo]);
  });

  it.each(demos.map((d) => [d.slug, d] as const))("%s: both captures exist in public/", (_slug, d) => {
    for (const p of [d.shot.light, d.shot.dark]) expect(existsSync(resolve("public", `.${p}`)), p).toBe(true);
  });

  it.each(demos.map((d) => [d.slug, d] as const))("%s: every money figure is explained", (_slug, d) => {
    const said = [d.blurb, d.replaces, d.time, d.point].flatMap((t) => t.match(MONEY) ?? []);
    for (const m of said) expect(d.figures.map((f) => f.value)).toContain(m);
    for (const f of d.figures) expect(said, `${f.value} is listed but not said`).toContain(f.value);
  });

  it("contains no em dashes or emojis in anything a visitor reads", () => {
    const text = JSON.stringify(raw);
    expect(text).not.toMatch(/—/);
    expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it("states the corrected price-sync figure, and it is the arithmetic it claims", () => {
    const prices = demos.find((d) => d.slug === "prices");
    expect(prices?.point).toContain("about $1,108");
    expect(prices?.point).not.toContain("1,200");
    // $40,000 a month through the apps, 52/12 weeks a month, 4% lag for 3 weeks.
    expect(Math.round(((40_000 * 12) / 52) * 0.04 * 3)).toBe(1108);
  });

  it("states the delivery figures as the arithmetic they claim", () => {
    const delivery = demos.find((d) => d.slug === "delivery");
    expect(delivery?.point).toContain("$400 a month");
    expect(40_000 * 0.01).toBe(400);
    expect(400 * 12).toBe(4800);
  });

  it("adds the stats up", () => {
    expect(totals(demos)).toEqual({ demos: 6, unitTests: 1271, e2eTests: 54, functions: 16 });
  });
});

describe("the schema refuses what would ship a broken card", () => {
  it("a host that is not the url's host", () => {
    const list = clone();
    if (list[0]) list[0].host = "elsewhere.tasti.io";
    expect(issues(list).join()).toMatch(/host must be/);
  });

  it("a plain http url", () => {
    const list = clone();
    if (list[0]) list[0].url = "http://morning-sheet.tasti.io";
    expect(issues(list).length).toBeGreaterThan(0);
  });

  it("a money figure with nothing behind it", () => {
    const list = clone();
    if (list[1]) list[1].point = "It saves $9,999 a month.";
    expect(issues(list).join()).toMatch(/\$9,999/);
  });

  it("a duplicate slug", () => {
    const list = clone();
    if (list[1] && list[0]) list[1].slug = list[0].slug;
    expect(issues(list).join()).toMatch(/duplicate slug/);
  });

  it("an unknown field", () => {
    const list = clone() as unknown as Record<string, unknown>[];
    if (list[0]) list[0].thumbnail = "/shots/x.jpg";
    expect(issues(list).length).toBeGreaterThan(0);
  });

  it("a repository outside the demo-* naming", () => {
    const list = clone();
    if (list[0]) list[0].repo = "tasti-desk";
    expect(issues(list).length).toBeGreaterThan(0);
  });
});

describe("the rendered page", () => {
  it("the built-in source has no em dashes in visible copy", () => {
    for (const f of [
      "src/app/Sections.tsx",
      "src/app/Page.tsx",
      "src/ui/Frame.tsx",
      "src/app/DemoCard.tsx",
      "index.html",
    ]) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/—|&mdash;/);
    }
  });
});
