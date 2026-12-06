import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../data/siteContent';

interface ExploreCarouselProps {
  projects: Project[];
  currentSlug: string;
}

export function ExploreCarousel({ projects, currentSlug }: ExploreCarouselProps) {
  const currentIdx = Math.max(
    0,
    projects.findIndex((p) => p.slug === currentSlug)
  );
  const initialFocus = (currentIdx + 1) % projects.length;
  const [focusIdx, setFocusIdx] = useState(initialFocus);

  const count = projects.length;
  const focused = projects[focusIdx];

  const shortestDelta = (from: number, to: number) => {
    let d = (to - from) % count;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

  return (
    <section className="page-shell hairline-t pt-16 pb-8 mt-24 overflow-hidden">
      <div className="flex items-center justify-between mb-10">
        <span className="t-label">(EXPLORE MORE)</span>
        <span className="t-label text-[var(--fg-muted)] tabular-nums">
          {String(focusIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </div>

      {/* Fanned Horizontal Card Deck */}
      <div className="relative h-[280px] sm:h-[340px] md:h-[400px] flex items-center justify-center">
        {projects.map((proj, idx) => {
          const rel = shortestDelta(focusIdx, idx);
          const absRel = Math.abs(rel);
          if (absRel > 3) return null;

          const isFocused = idx === focusIdx;
          const translateX = rel * 58;
          const rotate = rel * 4.5;
          const scale = Math.max(0.74, 1 - absRel * 0.1);
          const opacity = Math.max(0.22, 1 - absRel * 0.28);

          return (
            <button
              key={proj.slug}
              type="button"
              onClick={() => setFocusIdx(idx)}
              className="absolute rounded-[4px] overflow-hidden transition-all duration-500 cursor-pointer border border-[var(--border)] bg-[var(--bg)] p-0"
              style={{
                width: 'min(76vw, 480px)',
                aspectRatio: '3 / 2',
                transform: `translateX(${translateX}%) rotate(${rotate}deg) scale(${scale})`,
                opacity,
                zIndex: 30 - absRel * 5,
                transitionTimingFunction: 'var(--ease-expo)',
              }}
              aria-label={`Preview ${proj.title}`}
            >
              <img
                src={proj.coverImage}
                alt={proj.coverAlt}
                className="w-full h-full object-cover block"
              />
              {isFocused && proj.slug === currentSlug && (
                <span className="absolute top-3 left-3 px-2 py-1 rounded-[4px] text-[11px] font-semibold uppercase bg-[var(--inv-bg)] text-[var(--inv-fg)]">
                  Here
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Focused Project Caption + Open CTA */}
      <div className="mt-8 flex flex-col items-center text-center gap-2">
        <h3 className="t-h3 m-0">{focused.title}</h3>
        <div className="flex flex-wrap items-center justify-center gap-5 t-body-sm">
          <span className="text-[var(--fg-muted)]">
            {focused.year
              ? `${focused.category} · ${focused.year}`
              : focused.category}
          </span>
          <Link to={`/work/${focused.slug}`} className="sweep-link">
            Open project
          </Link>
        </div>

        {/* 11-Tick Bottom Ruler */}
        <div className="mt-6 flex items-center justify-center gap-1">
          {projects.map((proj, idx) => {
            const isHere = proj.slug === currentSlug;
            const isSel = idx === focusIdx;
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setFocusIdx(idx)}
                title={isHere ? `${proj.title} (Here)` : proj.title}
                aria-label={isHere ? `${proj.title} (Here)` : proj.title}
                className="w-3 h-7 flex items-center justify-center cursor-pointer bg-transparent border-0 p-0"
              >
                <span
                  className="block w-[1.5px] transition-all duration-300"
                  style={{
                    height: isSel ? '20px' : isHere ? '13px' : '8px',
                    backgroundColor: isHere ? 'var(--accent)' : 'var(--fg)',
                    opacity: isSel || isHere ? 1 : 0.3,
                  }}
                />
              </button>
            );
          })}
        </div>
        <span className="t-label text-[var(--fg-muted)] mt-1">
          {projects[currentIdx].title} (Here)
        </span>
      </div>
    </section>
  );
}
