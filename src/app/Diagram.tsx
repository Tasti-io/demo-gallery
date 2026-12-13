/**
 * How the demos fit together, drawn as inline SVG at build time from demos.json:
 * one shared source (Harbour & Co data and the design tokens) feeding every demo, and
 * inside each demo the same three layers. Two drawings, because a 1100-wide diagram
 * scaled into a 375 phone is unreadable: a wide one from md up, a tall one below.
 * Colours come from CSS classes on the shared tokens, so both themes are finished.
 */
import type { Demo } from "../data";

const ROLE: Record<Demo["modelRole"], string> = {
  none: "no model",
  transcribes: "model transcribes",
  drafts: "model drafts",
};

const fn = (n: number) => `${n} Vercel function${n === 1 ? "" : "s"}`;
const fmt = (n: number) => n.toLocaleString("en-US");

function Pill({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = "plain",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  tone?: "plain" | "accent";
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} className={tone === "accent" ? "d-pill-accent" : "d-pill"} />
      <text x={x + 14} y={y + h / 2 - 3} className="d-title">
        {title}
      </text>
      <text x={x + 14} y={y + h / 2 + 14} className="d-sub">
        {sub}
      </text>
    </g>
  );
}

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g className="d-line">
      <path d={`M${x1} ${y}H${x2 - 6}`} />
      <path d={`M${x2 - 10} ${y - 4}L${x2 - 4} ${y}L${x2 - 10} ${y + 4}`} />
    </g>
  );
}

export function WideDiagram({ demos }: { demos: Demo[] }) {
  const rowH = 64;
  const gap = 12;
  const top = 20;
  const height = top * 2 + demos.length * rowH + (demos.length - 1) * gap;
  const mid = height / 2;
  const src = { x: 16, y: mid - 96, w: 236, h: 192 };
  const col = { name: 324, ui: 568, fn: 754, core: 952 };
  const w = { ui: 160, fn: 172, core: 152 };

  return (
    <svg
      viewBox={`0 0 1120 ${height}`}
      className="diagram diagram-wide"
      role="img"
      aria-labelledby="diagram-wide-title"
      data-testid="diagram"
    >
      <title id="diagram-wide-title">{`harbour-data feeds the shared Harbour & Co data and design tokens into each of the ${demos.length} demos. Each demo is a React and TypeScript page, Vercel functions, and a pure, tested core.`}</title>
      <rect x={src.x} y={src.y} width={src.w} height={src.h} rx={14} className="d-source" />
      <text x={src.x + 18} y={src.y + 34} className="d-kicker">
        HARBOUR-DATA
      </text>
      <text x={src.x + 18} y={src.y + 66} className="d-head">
        Harbour &amp; Co
      </text>
      <text x={src.x + 18} y={src.y + 88} className="d-sub">
        4 rooms, menu, staff, rota
      </text>
      <text x={src.x + 18} y={src.y + 124} className="d-head">
        Design tokens
      </text>
      <text x={src.x + 18} y={src.y + 146} className="d-sub">
        tokens.css, as in Tasti Desk
      </text>
      <text x={src.x + 18} y={src.y + 174} className="d-mono">
        sync.mjs, drift checked in CI
      </text>

      {demos.map((d, i) => {
        const y = top + i * (rowH + gap);
        const cy = y + rowH / 2;
        const x0 = src.x + src.w;
        return (
          <g key={d.slug}>
            <path
              className="d-branch"
              d={`M${x0} ${mid}C${x0 + 40} ${mid} ${col.name - 48} ${cy} ${col.name - 8} ${cy}`}
            />
            <circle cx={col.name - 8} cy={cy} r={3.5} className="d-dot" />
            <text x={col.name} y={cy - 4} className="d-name">
              {d.title}
            </text>
            <text x={col.name} y={cy + 15} className="d-mono">
              {d.host}
            </text>
            <Pill x={col.ui} y={y + 6} w={w.ui} h={rowH - 12} title="React + TS page" sub="static, Vite" />
            <Arrow x1={col.ui + w.ui} x2={col.fn} y={cy} />
            <Pill x={col.fn} y={y + 6} w={w.fn} h={rowH - 12} title={fn(d.stats.functions)} sub={ROLE[d.modelRole]} />
            <Arrow x1={col.fn + w.fn} x2={col.core} y={cy} />
            <Pill
              x={col.core}
              y={y + 6}
              w={w.core}
              h={rowH - 12}
              title="Pure core"
              sub={`${fmt(d.stats.unitTests)} unit tests`}
              tone="accent"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function NarrowDiagram({ demos }: { demos: Demo[] }) {
  const rowH = 92;
  const gap = 12;
  const start = 132;
  const height = start + demos.length * (rowH + gap);
  const trunk = 30;

  return (
    <svg
      viewBox={`0 0 360 ${height}`}
      className="diagram diagram-narrow"
      role="img"
      aria-labelledby="diagram-narrow-title"
    >
      <title id="diagram-narrow-title">{`harbour-data feeds each of the ${demos.length} demos; each is a React page, Vercel functions and a pure core.`}</title>
      <rect x={4} y={4} width={352} height={96} rx={14} className="d-source" />
      <text x={20} y={32} className="d-kicker">
        HARBOUR-DATA
      </text>
      <text x={20} y={58} className="d-head">
        Harbour &amp; Co + design tokens
      </text>
      <text x={20} y={82} className="d-mono">
        sync.mjs, drift checked in CI
      </text>
      <path className="d-branch" d={`M${trunk} 100V${start + (demos.length - 1) * (rowH + gap) + rowH / 2}`} />
      {demos.map((d, i) => {
        const y = start + i * (rowH + gap);
        const cy = y + rowH / 2;
        return (
          <g key={d.slug}>
            <path className="d-branch" d={`M${trunk} ${cy}H52`} />
            <circle cx={52} cy={cy} r={3.5} className="d-dot" />
            <rect x={60} y={y} width={296} height={rowH} rx={12} className="d-pill" />
            <text x={76} y={y + 28} className="d-name">
              {d.title}
            </text>
            <text x={76} y={y + 52} className="d-sub">
              page → {fn(d.stats.functions).replace(" Vercel", "")} → pure core
            </text>
            <text x={76} y={y + 74} className="d-mono">
              {fmt(d.stats.unitTests)} unit tests · {ROLE[d.modelRole]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
