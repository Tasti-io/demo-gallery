/**
 * One demo: a browser frame around a real capture, then what the job is, what it
 * replaces, how long it takes by hand and the one point the demo proves.
 *
 * The picture is a crop of the demo's own README capture (npm run shots), one for each
 * theme. Generated artwork would be prettier and would quietly undercut the only claim
 * the page makes, which is that these things run.
 */
import { type Demo, sourceUrl } from "../data";
import { ButtonLink } from "../ui/Button";
import { LiveChip } from "../ui/Chip";
import { ArrowUpRight, GitHubIcon } from "../ui/icons";
import { delay } from "../ui/motion";

export function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  const titleId = `demo-${demo.slug}`;
  return (
    <article
      className="demo-card card fade-up flex flex-col overflow-hidden"
      style={delay(80 + index * 60)}
      aria-labelledby={titleId}
      data-testid="demo-card"
      data-slug={demo.slug}
    >
      <div className="browser" aria-hidden="true">
        <span className="browser-chrome">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-addr num">{demo.host}</span>
        </span>
        <span className="browser-shot">
          <img
            className="shot-light"
            src={demo.shot.light}
            alt=""
            width={760}
            height={475}
            loading="lazy"
            decoding="async"
          />
          <img
            className="shot-dark"
            src={demo.shot.dark}
            alt=""
            width={760}
            height={475}
            loading="lazy"
            decoding="async"
          />
        </span>
      </div>
      <span className="sr-only">Screenshot: {demo.shot.alt}</span>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 id={titleId} className="text-[22px] font-bold leading-tight">
            {demo.title}
          </h3>
          <LiveChip>Live</LiveChip>
        </div>
        <p className="num mt-1 text-[12.5px] text-muted">{demo.host}</p>
        <p className="mt-3 text-[14.5px] leading-[1.6] text-muted">{demo.blurb}</p>

        <dl className="facts mt-5">
          <div>
            <dt>Replaces</dt>
            <dd>{demo.replaces}</dd>
          </div>
          <div>
            <dt>By hand</dt>
            <dd>{demo.time}</dd>
          </div>
          <div className="point">
            <dt>The point</dt>
            <dd>{demo.point}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <ButtonLink href={demo.url} variant="primary" size="md" data-testid="open-demo">
            Open demo<span className="sr-only">: {demo.title}</span> <ArrowUpRight size={16} />
          </ButtonLink>
          <ButtonLink href={sourceUrl(demo)} variant="default" size="md" data-testid="source-code">
            <GitHubIcon size={16} /> Source code<span className="sr-only"> for {demo.title}</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
