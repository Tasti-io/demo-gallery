/**
 * Refreshes the `stats` of every demo in demos.json from the demo repositories checked
 * out next to this one. The page never fetches GitHub; these numbers are committed.
 *
 *   npm run stats                      # read the sibling checkouts
 *   npm run stats -- --run             # also run each demo's Vitest and use the real count
 *   npm run stats -- --root /checkouts
 *
 * unitTests: the "Vitest: N tests" line of the demo's README, or with --run the number
 *            Vitest itself reports (the two are compared and a mismatch is an error).
 * e2eTests:  the "Playwright: N smoke tests" line of the README (each runs at 1440 and 375).
 * functions: the files in api/ that are not tests.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const rootAt = args.indexOf("--root");
const root = resolve(rootAt > -1 ? (args[rootAt + 1] ?? "..") : "..");
const run = args.includes("--run");

type Entry = { slug: string; repo: string; stats: { unitTests: number; e2eTests: number; functions: number } };
const file = resolve("demos.json");
const demos = JSON.parse(readFileSync(file, "utf8")) as Entry[];

const grab = (text: string, re: RegExp, what: string, repo: string) => {
  const m = text.match(re);
  if (!m?.[1]) throw new Error(`${repo}: README has no ${what} line`);
  return Number(m[1]);
};

for (const d of demos) {
  const dir = join(root, d.repo);
  const readme = readFileSync(join(dir, "README.md"), "utf8");
  const unitTests = grab(readme, /Vitest: (\d+) tests/, "Vitest count", d.repo);
  const e2eTests = grab(readme, /Playwright: (\d+) smoke tests/, "Playwright count", d.repo);
  const functions = readdirSync(join(dir, "api")).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).length;

  if (run) {
    const out = execFileSync("npx", ["vitest", "run", "--reporter=json"], { cwd: dir, encoding: "utf8" });
    const counted = (JSON.parse(out.slice(out.indexOf("{"))) as { numTotalTests: number }).numTotalTests;
    if (counted !== unitTests) throw new Error(`${d.repo}: README says ${unitTests} tests, Vitest ran ${counted}`);
  }

  const before = JSON.stringify(d.stats);
  d.stats = { unitTests, e2eTests, functions };
  console.log(
    `${d.repo.padEnd(22)} ${JSON.stringify(d.stats)}${before === JSON.stringify(d.stats) ? "" : "  (changed)"}`,
  );
}

writeFileSync(file, `${JSON.stringify(demos, null, 2)}\n`);
