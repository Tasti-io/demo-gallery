/**
 * Captures the README images and the social card from the built page. Real captures
 * only: `npm run media` builds, serves and photographs it. Skipped in the normal e2e run.
 */
import { expect, type Page, test } from "@playwright/test";

test.skip(!process.env.MEDIA, "set MEDIA=1 (npm run media) to capture");
test.describe.configure({ mode: "serial" });

const OUT = "docs/media";

async function open(page: Page, theme: "light" | "dark") {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByTestId("demo-card")).toHaveCount(6);
  await page.evaluate(() => document.fonts.ready);
  // Lazy images: bring every card into view once so the captures are complete.
  for (const card of await page.getByTestId("demo-card").all()) await card.scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    [...document.images].filter((i) => i.offsetParent !== null).every((i) => i.complete && i.naturalWidth > 0),
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: ".topbar{position:static !important}" });
  await page.waitForTimeout(300);
}

test("desktop captures", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  for (const theme of ["light", "dark"] as const) {
    await open(page, theme);
    await page.screenshot({ path: `${OUT}/hero-${theme}.png` });
    await page.locator("#demos").screenshot({ path: `${OUT}/demos-${theme}.png` });
    await page.locator("#built").screenshot({ path: `${OUT}/built-${theme}.png` });
  }

  // Social card, 1200 x 630: the hero with the first row of cards rising under it.
  await page.setViewportSize({ width: 1200, height: 630 });
  await open(page, "light");
  await page.screenshot({ path: "public/og.png" });
});

test("mobile captures", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile");
  for (const theme of ["light", "dark"] as const) {
    await open(page, theme);
    await page.screenshot({ path: `${OUT}/mobile-hero-${theme}.png` });
    await page
      .getByTestId("demo-card")
      .nth(4)
      .screenshot({ path: `${OUT}/mobile-card-${theme}.png` });
  }
});
