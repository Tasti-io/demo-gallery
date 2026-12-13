/**
 * The smoke test, desktop 1440 and phone 375, against the built page: every card is
 * there with the right links, the theme toggle switches and remembers, the video waits
 * to be asked, and nothing overflows sideways.
 */
import { expect, test } from "@playwright/test";
import raw from "../demos.json" with { type: "json" };

test.skip(Boolean(process.env.MEDIA), "media capture run");

const demos = raw as { slug: string; title: string; url: string; host: string; repo: string }[];

test("all six cards render with the right links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Things that run.");
  const cards = page.getByTestId("demo-card");
  await expect(cards).toHaveCount(demos.length);

  for (const [i, d] of demos.entries()) {
    const card = cards.nth(i);
    await expect(card).toHaveAttribute("data-slug", d.slug);
    await expect(card.getByRole("heading", { level: 3 })).toHaveText(d.title);
    await expect(card.getByTestId("open-demo")).toHaveAttribute("href", d.url);
    await expect(card.getByTestId("source-code")).toHaveAttribute("href", `https://github.com/Tasti-io/${d.repo}`);
    await expect(card.getByText(d.host, { exact: true }).first()).toBeAttached();
  }
});

test("the card captures load for the current theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const first = page.getByTestId("demo-card").first();
  await first.scrollIntoViewIfNeeded();
  const light = first.locator("img.shot-light");
  await expect(light).toBeVisible();
  await expect.poll(() => light.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  await expect(first.locator("img.shot-dark")).toBeHidden();
});

test("the top bar links out to GitHub and Tasti Desk", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "Tasti-io on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Tasti-io",
  );
  await expect(nav.getByRole("link", { name: /Tasti Desk/ })).toHaveAttribute("href", "https://desk.tasti.io");
});

test("the theme toggle switches, swaps the captures and remembers", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(page.getByTestId("demo-card").first().locator("img.shot-light")).toBeHidden();
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
});

test("the walkthrough video waits to be asked", async ({ page }) => {
  await page.goto("/");
  const video = page.locator("#walkthrough video");
  await expect(video).toHaveAttribute("preload", "none");
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused && !v.autoplay)).toBe(true);
});

test("how they are built and the footer frame the page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /six small apps/ })).toBeAttached();
  await expect(page.getByRole("img", { name: /harbour-data feeds/ }).first()).toBeAttached();
  await expect(page.getByTestId("stats-table").locator("tbody tr")).toHaveCount(demos.length);
  await expect(page.getByText("Harbour & Co is invented. The machinery is not.", { exact: false })).toBeVisible();
});

test("nothing overflows sideways", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
