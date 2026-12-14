/**
 * demos.json is the one place a demo is added. This file is its contract: the page, the
 * build and the tests all read the list through `loadDemos`, so a missing field or a
 * malformed link fails the build instead of shipping a broken card.
 */
import { z } from "zod";
import raw from "../demos.json" with { type: "json" };

export const GITHUB_ORG = "https://github.com/Tasti-io";

/** Money as it is written on the page: "$400", "$1,108", "$2,780.79". */
export const MONEY = /\$\d{1,3}(?:,\d{3})*(?:\.\d{2})?/g;

const https = z.url({ protocol: /^https$/ });

export const DemoSchema = z
  .object({
    slug: z.string().regex(/^[a-z][a-z0-9-]*$/, "lowercase words joined by hyphens"),
    title: z.string().min(2).max(40),
    /** Repository name under github.com/Tasti-io. */
    repo: z.string().regex(/^demo-[a-z0-9-]+$/, "a demo-* repository name"),
    url: https,
    /** Shown in the card's address bar; must be the url's own host. */
    host: z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/),
    blurb: z.string().min(40).max(320),
    replaces: z.string().min(10).max(110),
    time: z.string().min(5).max(80),
    point: z.string().min(20).max(220),
    /** Every money figure in the card's words, with the arithmetic or the sample it comes from. */
    figures: z.array(z.object({ value: z.string().regex(/^\$[\d,.]+$/), basis: z.string().min(10) })),
    /** What a language model does in this demo, if anything. */
    model: z.string().min(4).max(120),
    /** The same, as one word for the diagram: the model transcribes, drafts, or is not used. */
    modelRole: z.enum(["none", "transcribes", "drafts"]),
    shot: z.object({
      light: z.string().regex(/^\/shots\/[a-z0-9-]+-light\.webp$/),
      dark: z.string().regex(/^\/shots\/[a-z0-9-]+-dark\.webp$/),
      alt: z.string().min(20),
    }),
    /** Counted from each demo's own test run (npm run stats); never fetched at runtime. */
    stats: z.object({
      unitTests: z.int().positive(),
      e2eTests: z.int().positive(),
      functions: z.int().positive(),
    }),
  })
  .strict()
  .superRefine((d, ctx) => {
    if (new URL(d.url).host !== d.host)
      ctx.addIssue({ code: "custom", message: `host must be ${new URL(d.url).host}` });
    const listed = new Set(d.figures.map((f) => f.value));
    for (const field of ["blurb", "replaces", "time", "point"] as const) {
      for (const m of d[field].match(MONEY) ?? []) {
        if (!listed.has(m))
          ctx.addIssue({ code: "custom", message: `${field} says ${m}, which figures does not explain` });
      }
    }
  });

export const DemosSchema = z
  .array(DemoSchema)
  .min(1)
  .superRefine((list, ctx) => {
    for (const key of ["slug", "repo", "url", "host"] as const) {
      const seen = new Set<string>();
      for (const d of list) {
        if (seen.has(d[key])) ctx.addIssue({ code: "custom", message: `duplicate ${key} ${d[key]}` });
        seen.add(d[key]);
      }
    }
  });

export type Demo = z.infer<typeof DemoSchema>;

export const sourceUrl = (d: Pick<Demo, "repo">) => `${GITHUB_ORG}/${d.repo}`;

export function loadDemos(input: unknown = raw): Demo[] {
  return DemosSchema.parse(input);
}

export function totals(demos: Demo[]) {
  return {
    demos: demos.length,
    unitTests: demos.reduce((s, d) => s + d.stats.unitTests, 0),
    e2eTests: demos.reduce((s, d) => s + d.stats.e2eTests, 0),
    functions: demos.reduce((s, d) => s + d.stats.functions, 0),
  };
}
