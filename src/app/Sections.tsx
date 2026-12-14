/**
 * The sections between the hero and the footer: the walkthrough video, the demos, how
 * they are built, and the note about the numbers.
 */
import { type Demo, sourceUrl, totals } from "../data";
import { Card } from "../ui/Card";
import { ArrowUpRight } from "../ui/icons";
import { delay } from "../ui/motion";
import { DemoCard } from "./DemoCard";
import { NarrowDiagram, WideDiagram } from "./Diagram";

const fmt = (n: number) => n.toLocaleString("en-US");

export function HeroStats({ demos }: { demos: Demo[] }) {
  const t = totals(demos);
  const items = [
    { value: t.demos, label: "working demos" },
    { value: t.unitTests, label: "unit tests" },
    { value: t.e2eTests * 2, label: "browser checks", note: "desktop and phone" },
    { value: 0, label: "sign-ups needed" },
  ];
  return (
    <dl
      className="fade-up mx-auto mt-10 grid max-w-[760px] grid-cols-2 gap-px overflow-hidden rounded-[14px] bg-line shadow-[var(--shadow-card)] sm:grid-cols-4"
      style={delay(180)}
      data-testid="hero-stats"
    >
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse gap-1 bg-surface px-4 py-4">
          <dt className="text-[12.5px] text-muted">{s.label}</dt>
          <dd className="num text-[clamp(24px,3vw,32px)] font-semibold tracking-[-0.03em]" data-count={s.value}>
            {fmt(s.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Walkthrough() {
  return (
    <section
      id="walkthrough"
      aria-labelledby="walkthrough-title"
      className="relative z-[1] mx-auto max-w-[1180px] scroll-mt-20 px-3 sm:px-5"
    >
      <div className="card-float fade-up grid overflow-hidden lg:grid-cols-[1.45fr_1fr]" style={delay(240)}>
        <div className="video-wrap">
          {/* biome-ignore lint/a11y/useMediaCaption: no transcript of the clip exists yet; the text beside it says what it shows. */}
          <video
            controls
            playsInline
            preload="none"
            poster="/media/avo-timothys-poster.jpg"
            width={1920}
            height={1080}
            aria-label="Walkthrough of the marketing engine: one sentence in, one click to approve, the banner found on the live page"
          >
            <source src="/media/avo-timothys.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="kicker">Walkthrough · custom build</p>
          <h2 id="walkthrough-title" className="mt-4 text-[clamp(24px,2.6vw,32px)] font-bold leading-[1.1]">
            An engine that knows the menu, makes the posts and checks they went out
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.6] text-muted">
            Built for a frozen yogurt shop in Richmond, BC. It knows every flavour and the brand, plans the week&rsquo;s
            posts, makes the photos in the shop&rsquo;s own style and publishes once someone approves. One sentence goes
            to Google, Instagram, Facebook and the website banner, and Avo opens each page to check the post is really
            there before it reports back.
          </p>
          <p className="mt-3 text-[13px] leading-[1.55] text-muted">
            The clip shows one piece of it: a sentence in, one click to approve, the banner found on the live page. It
            has sound; it only plays when you press play.
          </p>
        </div>
      </div>
    </section>
  );
}

export function DemoGrid({ demos }: { demos: Demo[] }) {
  return (
    <section
      id="demos"
      aria-labelledby="demos-title"
      className="mx-auto max-w-[1180px] scroll-mt-20 px-3 pt-24 sm:px-5"
    >
      <div className="px-2 sm:px-0">
        <p className="kicker">Try them yourself</p>
        <h2 id="demos-title" className="display mt-4 max-w-[20ch] text-[clamp(32px,4.6vw,54px)]">
          Six jobs done by hand today. <span className="text-accent-text">Done properly.</span>
        </h2>
        <p className="lead mt-5 max-w-[62ch] text-[17px] leading-[1.6]">
          Each one runs on Harbour &amp; Co, an invented four-room restaurant group. Open any of them and use it;
          nothing asks you to sign in. The source of every one is public.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {demos.map((d, i) => (
          <DemoCard key={d.slug} demo={d} index={i} />
        ))}
      </div>
    </section>
  );
}

const RULES = [
  ["A model transcribes or drafts. It never does the arithmetic.", "Code calculates, in integer cents, and is tested."],
  ["Anything that cannot be computed honestly is set aside,", "with the reason in words, and counted in no total."],
  ["Every public endpoint is guarded:", "a spend cap, a kill switch, size caps, a rate limit, a prepared fallback."],
  ["The same frame and the same checks everywhere:", "typecheck, Biome, Vitest, build and Playwright on every push."],
] as const;

export function HowBuilt({ demos }: { demos: Demo[] }) {
  const t = totals(demos);
  return (
    <section id="built" aria-labelledby="built-title" className="mx-auto max-w-[1180px] scroll-mt-20 px-5 pt-28">
      <p className="kicker">How they are built</p>
      <h2 id="built-title" className="display mt-4 max-w-[18ch] text-[clamp(32px,4.6vw,54px)]">
        One data set, one design, <span className="text-accent-text">six small apps.</span>
      </h2>
      <p className="lead mt-5 max-w-[64ch] text-[17px] leading-[1.6]">
        Every demo vendors the same invented restaurant group and the same design tokens from one repository, and every
        one is the same three layers: a static React page, a few Vercel functions that validate and shape, and a pure
        core with no clock, no network and no model in it, which is where the tests live.
      </p>

      <Card className="mt-10 overflow-hidden p-4 sm:p-6">
        <WideDiagram demos={demos} />
        <NarrowDiagram demos={demos} />
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card className="self-start overflow-hidden">
          <table className="stack-sm stats-table w-full text-left text-[14px]" data-testid="stats-table">
            <caption className="sr-only">Tests and functions in each demo</caption>
            <thead>
              <tr>
                <th scope="col">Demo</th>
                <th scope="col" className="text-right">
                  Unit tests
                </th>
                <th scope="col" className="text-right">
                  Browser checks
                </th>
                <th scope="col" className="text-right">
                  Functions
                </th>
                <th scope="col">Model</th>
              </tr>
            </thead>
            <tbody>
              {demos.map((d) => (
                <tr key={d.slug}>
                  <td>
                    <a className="font-semibold hover:text-accent-text" href={sourceUrl(d)}>
                      {d.repo}
                    </a>
                  </td>
                  <td data-label="Unit tests" className="num text-right">
                    {fmt(d.stats.unitTests)}
                  </td>
                  <td data-label="Browser checks" className="num text-right">
                    {d.stats.e2eTests} x 2
                  </td>
                  <td data-label="Functions" className="num text-right">
                    {d.stats.functions}
                  </td>
                  <td data-label="Model" className="text-muted">
                    {d.modelRole === "none" ? "none" : d.modelRole}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">All six</th>
                <td data-label="Unit tests" className="num text-right font-semibold">
                  {fmt(t.unitTests)}
                </td>
                <td data-label="Browser checks" className="num text-right font-semibold">
                  {t.e2eTests} x 2
                </td>
                <td data-label="Functions" className="num text-right font-semibold">
                  {t.functions}
                </td>
                <td data-label="Model" className="text-muted">
                  {demos.filter((d) => d.modelRole === "none").length} of {t.demos} use none
                </td>
              </tr>
            </tfoot>
          </table>
        </Card>
        <Card className="p-6 sm:p-7">
          <p className="kicker">The rules they share</p>
          <ul className="mt-4 space-y-3.5">
            {RULES.map(([a, b]) => (
              <li key={a} className="flex gap-3 text-[14.5px] leading-[1.55]">
                <span className="mt-[8px] size-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-muted">
                  <b className="font-semibold text-fg">{a}</b> {b}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/Tasti-io/harbour-data"
            className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-text hover:underline"
          >
            The shared data and tokens <ArrowUpRight size={15} />
          </a>
        </Card>
      </div>
    </section>
  );
}

export function Numbers() {
  return (
    <section aria-labelledby="numbers-title" className="mx-auto max-w-[1180px] px-5 pt-16">
      <div className="note">
        <h2 id="numbers-title" className="text-[17px] font-bold">
          About the numbers
        </h2>
        <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
          Every money figure on this page is arithmetic on an assumption stated next to it ($40,000 a month through the
          delivery apps, a 4% increase, three weeks) or a figure from a demo&rsquo;s own invented sample, not a result
          measured at a client. Your numbers are different, and working out which of these jobs is actually expensive
          for you is the first thing a conversation is for.
        </p>
      </div>
    </section>
  );
}
