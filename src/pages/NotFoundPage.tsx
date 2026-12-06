import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projects, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

export function NotFoundPage() {
  const { setNavbarState } = useNavbar();

  useEffect(() => {
    document.title = `Page not found — ${siteConfig.brandName}`;
    setNavbarState({ label: 'PAGE NOT FOUND', progress: 0, showProgress: false });
  }, [setNavbarState]);

  const cx = 300;
  const cy = 300;
  const r = 225;

  const segments = [
    {
      label: `WORK ${projects.length}`,
      to: '/work',
      start: 6,
      end: 78,
      labelAngle: 42,
    },
    {
      label: 'ABOUT',
      to: '/about',
      start: 90,
      end: 162,
      labelAngle: 126,
    },
    {
      label: 'LOGBOOK',
      to: '/logbook',
      start: 174,
      end: 246,
      labelAngle: 210,
    },
    {
      label: 'TAKEAWAY',
      to: '/takeaway',
      start: 258,
      end: 300,
      labelAngle: 279,
    },
  ];

  // Missing top-left arc ("THIS PAGE")
  const missingStart = 312;
  const missingEnd = 354;
  const missingStartInner = polarToCartesian(cx, cy, r - 9, missingStart);
  const missingStartOuter = polarToCartesian(cx, cy, r + 9, missingStart);
  const missingEndInner = polarToCartesian(cx, cy, r - 9, missingEnd);
  const missingEndOuter = polarToCartesian(cx, cy, r + 9, missingEnd);
  const missingLabelPos = polarToCartesian(cx, cy, r + 32, 333);

  return (
    <main className="page-shell min-h-[82dvh] pt-28 pb-12 flex items-center justify-center">
      <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
        {/* Interactive 5-Arc Circular Ring SVG */}
        <svg
          viewBox="0 0 600 600"
          className="w-full h-full overflow-visible"
          aria-label="Site navigation ring"
        >
          {/* 4 Active Navigable Arcs */}
          {segments.map((seg) => {
            const labelPos = polarToCartesian(cx, cy, r + 30, seg.labelAngle);
            return (
              <Link
                key={seg.to}
                to={seg.to}
                aria-label={seg.label}
                className="group cursor-pointer"
              >
                <path
                  d={describeArc(cx, cy, r, seg.start, seg.end)}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="36"
                />
                <path
                  d={describeArc(cx, cy, r, seg.start, seg.end)}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="transition-opacity duration-300 opacity-85 group-hover:opacity-100"
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-current text-[11px] font-semibold tracking-[-0.02em] uppercase opacity-65 group-hover:opacity-100 transition-opacity"
                >
                  {seg.label}
                </text>
              </Link>
            );
          })}

          {/* 5th Missing Thin Arc with Perpendicular End-Ticks ("THIS PAGE") */}
          <g opacity="0.38">
            <path
              d={describeArc(cx, cy, r, missingStart, missingEnd)}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
            <line
              x1={missingStartInner.x}
              y1={missingStartInner.y}
              x2={missingStartOuter.x}
              y2={missingStartOuter.y}
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line
              x1={missingEndInner.x}
              y1={missingEndInner.y}
              x2={missingEndOuter.x}
              y2={missingEndOuter.y}
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <text
              x={missingLabelPos.x}
              y={missingLabelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-current text-[11px] font-semibold tracking-[-0.02em] uppercase"
            >
              THIS PAGE
            </text>
          </g>
        </svg>

        {/* Centered Error Copy */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10 pointer-events-none">
          <span className="t-label text-[var(--fg-muted)] mb-2">
            <ScrambleText text="ERROR 404" durationMs={520} />
          </span>
          <h1 className="t-h2 m-0 mb-3">
            <ScrambleText text="PAGE NOT FOUND" durationMs={760} />
          </h1>
          <p className="t-body-sm text-[var(--fg-muted)] max-w-[260px] m-0 mb-6">
            One part of the ring is missing. The rest of the site is still here.
          </p>
          <Link to="/" className="btn-primary no-underline pointer-events-auto">
            Back to the work
          </Link>
        </div>
      </div>
    </main>
  );
}
