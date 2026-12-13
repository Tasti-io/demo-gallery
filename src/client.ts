/**
 * Everything the page does in the browser, without a framework: the theme toggle, the
 * frosted top bar once the page scrolls, and the hero figures counting up once.
 * The markup is complete without this file; it only adds behaviour.
 */
import "./index.css";

type Theme = "light" | "dark";
const KEY = "tasti-theme";
const root = document.documentElement;
const current = (): Theme => (root.dataset.theme === "dark" ? "dark" : "light");

function applyTheme(theme: Theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0e1111" : "#f6f7f7");
  const next = theme === "dark" ? "light" : "dark";
  for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]")) {
    b.setAttribute("aria-label", `Switch to ${next} theme`);
    b.title = `Switch to ${next} theme`;
  }
}

function stored(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

applyTheme(current());
for (const b of document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]")) {
  b.addEventListener("click", () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    applyTheme(next);
  });
}
// Follow the OS while the visitor has not chosen.
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!stored()) applyTheme(e.matches ? "dark" : "light");
});

// Top bar: transparent over the hero, frosted once the page scrolls.
const bar = document.querySelector<HTMLElement>(".topbar");
const onScroll = () => bar?.setAttribute("data-scrolled", String(window.scrollY > 8));
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Count the hero figures up once, unless the visitor prefers less motion.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const el of document.querySelectorAll<HTMLElement>("[data-count]")) {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target) || target < 10) continue;
    const start = performance.now();
    const ms = 900;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - (1 - p) ** 3;
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
