import type { Demo } from "../data";
import { Footer, Hero, TopBar } from "../ui/Frame";
import { DemoGrid, HeroStats, HowBuilt, Numbers, Walkthrough } from "./Sections";

export function Page({ demos }: { demos: Demo[] }) {
  return (
    <>
      <a
        href="#demos"
        className="sr-only z-50 rounded-lg bg-surface px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to the demos
      </a>
      <TopBar />
      <main id="top">
        <Hero
          kicker="Tasti.io · working demos"
          title={
            <>
              Things that <span className="text-accent-text">run.</span>
            </>
          }
          lead="Not slides. Each one takes a job a multi-location restaurant operator does by hand today and does it properly, end to end, on an invented group. Open any of them and use it. Nothing asks you to sign in."
        >
          <HeroStats demos={demos} />
        </Hero>
        <Walkthrough />
        <DemoGrid demos={demos} />
        <HowBuilt demos={demos} />
        <Numbers />
      </main>
      <Footer />
    </>
  );
}
