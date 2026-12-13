/**
 * The frame every Tasti demo shares: top bar, hero, footer. Copied from the reference demo
 * (demo-invoice-reader/src/ui/Frame.tsx) and adapted for the one page that lists them:
 * here the top bar points outward (GitHub, Tasti Desk) instead of back to "All demos".
 *
 * Rendered once at build time. The only behaviour (the frosted bar once the page scrolls,
 * the theme toggle) lives in src/client.ts.
 */
import type { ReactNode } from "react";
import { GITHUB_ORG } from "../data";
import { ButtonLink } from "./Button";
import { ArrowUpRight, GitHubIcon } from "./icons";
import { Logo } from "./Logo";
import { delay } from "./motion";
import { ThemeToggle } from "./ThemeToggle";

export const LINKS = {
  gallery: "https://demo.tasti.io",
  desk: "https://desk.tasti.io",
  github: GITHUB_ORG,
  source: `${GITHUB_ORG}/demo-gallery`,
  harbour: `${GITHUB_ORG}/harbour-data`,
  site: "https://www.tasti.io",
} as const;

export function TopBar() {
  return (
    <header className="topbar" data-scrolled="false">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1180px] items-center gap-2 px-5">
        <a href="#top" className="flex items-center gap-2.5 rounded-lg font-semibold tracking-[-0.01em]">
          <Logo size={26} />
          <span className="text-[15.5px]">Demos</span>
          <span className="hidden text-[13px] font-medium text-muted sm:inline">by Tasti.io</span>
        </a>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <a
            href="#built"
            className="hidden rounded-lg px-2.5 py-1.5 text-[14px] font-medium text-muted transition-colors hover:text-fg md:inline"
          >
            How they are built
          </a>
          <a
            href={LINKS.github}
            aria-label="Tasti-io on GitHub"
            title="Tasti-io on GitHub"
            className="inline-grid size-9 place-items-center rounded-xl text-muted transition hover:bg-surface-2 hover:text-fg"
          >
            <GitHubIcon />
          </a>
          <ThemeToggle />
          <ButtonLink href={LINKS.desk} variant="default" size="sm" className="ml-1">
            Tasti Desk <ArrowUpRight size={15} />
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}

export function Hero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-x-clip" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="relative z-[1] mx-auto max-w-[1180px] px-5 pt-12 pb-10 text-center sm:pt-20">
        <p className="kicker fade-up">{kicker}</p>
        <h1
          id="hero-title"
          className="display fade-up mx-auto mt-5 max-w-[15ch] text-[clamp(44px,8vw,96px)]"
          style={delay(60)}
        >
          {title}
        </h1>
        <p
          className="lead fade-up mx-auto mt-6 max-w-[60ch] text-[clamp(16.5px,1.6vw,19px)] leading-[1.55]"
          style={delay(120)}
        >
          {lead}
        </p>
        {children}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-[46ch]">
          <div className="flex items-center gap-2.5 font-semibold">
            <Logo size={22} /> Tasti.io demos
          </div>
          <p className="mt-3 text-[14px] text-muted">
            Harbour &amp; Co is invented. The machinery is not. Every money figure on this page is arithmetic on a
            stated assumption or on a demo&rsquo;s own sample data, not a result measured at a client.
          </p>
          <p className="mt-3 text-[14px] text-muted">
            Built by Yuriy Romanyuk in Vancouver.{" "}
            <a className="text-accent-text hover:underline" href="mailto:yuriy@tasti.io">
              yuriy@tasti.io
            </a>
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-[14px] sm:text-right">
          <li>
            <a className="text-muted hover:text-fg" href={LINKS.source}>
              Source on GitHub
            </a>
          </li>
          <li>
            <a className="text-muted hover:text-fg" href={LINKS.github}>
              All repositories
            </a>
          </li>
          <li>
            <a className="text-muted hover:text-fg" href={LINKS.harbour}>
              Harbour &amp; Co data
            </a>
          </li>
          <li>
            <a className="text-muted hover:text-fg" href={LINKS.desk}>
              Tasti Desk
            </a>
          </li>
          <li>
            <a className="text-muted hover:text-fg" href={LINKS.site}>
              tasti.io
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
