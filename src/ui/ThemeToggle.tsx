import { MoonIcon, SunIcon } from "./icons";

/**
 * Light by default, dark when the OS asks or the visitor picks it. The page is rendered
 * once at build time, so both icons are in the markup and CSS shows the right one for
 * the current data-theme; src/client.ts wires the click and keeps the label in step.
 * index.html sets data-theme before the first paint, so there is no flash.
 */
export function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle=""
      aria-label="Switch theme"
      title="Switch theme"
      className="inline-grid size-9 place-items-center rounded-xl text-muted transition hover:bg-surface-2 hover:text-fg"
    >
      <SunIcon className="theme-icon-sun" />
      <MoonIcon className="theme-icon-moon" />
    </button>
  );
}
