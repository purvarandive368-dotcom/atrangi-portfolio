import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectFilterGroup, projects, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';

type Filter = 'All' | ProjectFilterGroup;
const FILTERS: Filter[] = ['All', 'UI/UX & Web', 'Branding & Graphic'];

export function WorkPage() {
  const { setNavbarState } = useNavbar();
  const [filter, setFilter] = useState<Filter>('All');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [previewSlug, setPreviewSlug] = useState<string>(projects[0].slug);

  useEffect(() => {
    document.title = `Work — ${siteConfig.brandName}`;
    setNavbarState({ label: 'PROJECTS', progress: 0, showProgress: false });
  }, [setNavbarState]);

  const counts = useMemo(
    () => ({
      All: projects.length,
      'UI/UX & Web': projects.filter((p) => p.filterGroup === 'UI/UX & Web').length,
      'Branding & Graphic': projects.filter(
        (p) => p.filterGroup === 'Branding & Graphic'
      ).length,
    }),
    []
  );

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((p) => p.filterGroup === filter),
    [filter]
  );

  // Keep preview valid when filter changes
  useEffect(() => {
    if (!filtered.some((p) => p.slug === previewSlug) && filtered[0]) {
      setPreviewSlug(filtered[0].slug);
    }
  }, [filtered, previewSlug]);

  const activePreview =
    filtered.find((p) => p.slug === (hoveredSlug ?? previewSlug)) ?? filtered[0];

  return (
    <main className="page-shell pt-32 pb-8">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
        <h1 className="t-h1 m-0">
          <ScrambleText text="WORK" />
        </h1>
        <p className="t-body-md text-[var(--fg-muted)] max-w-md m-0 md:text-right">
          {siteConfig.workIntro}
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 hairline-b">
        <span className="t-body-sm text-[var(--fg-muted)] tabular-nums">
          {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        </span>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              data-active={filter === item}
              className="pill-btn"
            >
              <span>{item}</span>
              <span className="opacity-55 tabular-nums">{counts[item]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop & Tablet 2-Column Split */}
      <div className="hidden md:grid grid-cols-12 gap-12 pt-8 items-start">
        <div
          className="col-span-7 lg:col-span-8 work-list"
          data-hovered={hoveredSlug !== null}
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {filtered.map((proj) => {
            const isHovered = hoveredSlug === proj.slug;
            return (
              <Link
                key={proj.slug}
                to={`/work/${proj.slug}`}
                data-active-row={isHovered}
                onMouseEnter={() => {
                  setHoveredSlug(proj.slug);
                  setPreviewSlug(proj.slug);
                }}
                onFocus={() => {
                  setHoveredSlug(proj.slug);
                  setPreviewSlug(proj.slug);
                }}
                className="work-row hairline-b min-h-[60px] py-3.5 grid grid-cols-12 items-center gap-4 text-inherit no-underline"
              >
                <span className="col-span-5 t-body-md font-semibold truncate">
                  {proj.title}
                </span>
                <span className="col-span-5 t-body-sm text-[var(--fg-muted)] truncate">
                  {proj.category}
                </span>
                <span className="col-span-2 t-body-sm text-[var(--fg-muted)] text-right tabular-nums">
                  {proj.year ?? ''}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Sticky 3:2 Preview Column */}
        <aside className="col-span-5 lg:col-span-4 sticky top-24">
          {activePreview && (
            <div className="flex flex-col gap-3">
              <Link
                to={`/work/${activePreview.slug}`}
                className="block relative w-full aspect-[3/2] rounded-[4px] overflow-hidden border border-[var(--border)] bg-[var(--hover-fill)]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePreview.slug}
                    src={activePreview.coverImage}
                    alt={activePreview.coverAlt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="w-full h-full object-cover block"
                  />
                </AnimatePresence>
              </Link>

              <p className="t-body-sm text-[var(--fg-muted)] m-0 pt-1 leading-relaxed">
                {activePreview.summary}
              </p>

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="t-label text-[var(--fg-muted)] truncate">
                  {activePreview.role}
                </span>
                <Link
                  to={`/work/${activePreview.slug}`}
                  className="sweep-link t-body-sm shrink-0"
                >
                  View project
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Mobile Vertical Card Feed (<=809px) */}
      <div className="md:hidden pt-6 divide-y divide-[var(--border)]">
        {filtered.map((proj) => (
          <article key={proj.slug} className="py-7 first:pt-2 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="t-h4 m-0">{proj.title}</h2>
              {proj.year && (
                <span className="t-label text-[var(--fg-muted)] tabular-nums shrink-0">
                  {proj.year}
                </span>
              )}
            </div>

            <span className="t-label text-[var(--fg-muted)]">{proj.category}</span>

            <Link
              to={`/work/${proj.slug}`}
              className="block w-full aspect-[3/2] rounded-[4px] overflow-hidden border border-[var(--border)]"
            >
              <img
                src={proj.coverImage}
                alt={proj.coverAlt}
                className="w-full h-full object-cover block"
              />
            </Link>

            <p className="t-body-sm text-[var(--fg-muted)] m-0 leading-relaxed">
              {proj.summary}
            </p>

            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="t-label text-[var(--fg-muted)] truncate">
                {proj.role}
              </span>
              <Link to={`/work/${proj.slug}`} className="sweep-link t-body-sm shrink-0">
                View project
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
