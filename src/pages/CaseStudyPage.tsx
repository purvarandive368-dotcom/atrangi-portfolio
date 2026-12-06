import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProjectLiveLink, projects, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { StoryDrawer } from '../components/StoryDrawer';
import { ExploreCarousel } from '../components/ExploreCarousel';
import { CaseStudyVideoBlock } from '../components/CaseStudyVideoBlock';
import { NotFoundPage } from './NotFoundPage';

function ArrowUpRightIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

function LiveLinksGroup({
  links,
  projectTitle,
  placement,
}: {
  links?: ProjectLiveLink[];
  projectTitle: string;
  placement: 'top' | 'bottom';
}) {
  if (!links || links.length === 0) return null;

  return (
    <div
      data-live-links={placement}
      className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
    >
      {links.map((link, idx) => {
        const isPrimary = idx === 0;
        const accessibleName =
          link.label.toLowerCase() === 'view live website'
            ? `Open ${projectTitle} live website in a new tab`
            : `Open ${projectTitle} ${link.label} in a new tab`;

        return (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={accessibleName}
            className={
              isPrimary
                ? 'btn-primary min-h-[44px] no-underline whitespace-nowrap'
                : 'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[4px] border border-[var(--border)] bg-transparent text-[var(--fg)] text-[14px] font-semibold tracking-[-0.02em] no-underline whitespace-nowrap transition-colors duration-200 hover:bg-[var(--hover-fill)] hover:border-[var(--fg)] focus-visible:outline-1'
            }
          >
            <span>{link.label}</span>
            <ArrowUpRightIcon />
          </a>
        );
      })}
    </div>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const { setNavbarState } = useNavbar();

  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [storyOpen, setStoryOpen] = useState(false);
  const figureRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} — ${siteConfig.brandName}`;
    setActiveMediaIdx(0);
    setNavbarState({
      label: 'CASE',
      progress: 1 / project.gallery.length,
      showProgress: true,
    });
  }, [project, setNavbarState]);

  useEffect(() => {
    if (!project) return;
    const elements = figureRefs.current.filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number(visible[0].target.getAttribute('data-fig-idx'));
          if (!Number.isNaN(idx)) {
            setActiveMediaIdx(idx);
            setNavbarState({
              label: 'CASE',
              progress: (idx + 1) / project.gallery.length,
              showProgress: true,
            });
          }
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project, setNavbarState]);

  if (!project) {
    return <NotFoundPage />;
  }

  const scrollToFigure = (idx: number) => {
    const el = figureRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <main className="page-shell pt-28 sm:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)_168px] gap-10 xl:gap-12 items-start">
          {/* Column 1: Left Sticky Info Sidebar */}
          <aside className="lg:sticky lg:top-24 flex flex-col gap-6">
            <div>
              <Link
                to="/work"
                className="sweep-link t-label text-[var(--fg-muted)] hover:text-[var(--fg)] mb-5"
              >
                ← Back to work
              </Link>

              <h1 className="t-h1 m-0 mt-3">
                <ScrambleText text={project.title.toUpperCase()} />
              </h1>
            </div>

            <p className="t-body-sm text-[var(--fg-muted)] m-0 leading-relaxed">
              {project.summary}
            </p>

            {/* Metadata Table */}
            <dl className="m-0 hairline-t divide-y divide-[var(--border)] t-body-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[var(--fg-muted)] shrink-0">Category</dt>
                <dd className="m-0 text-right font-medium">{project.category}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[var(--fg-muted)] shrink-0">Role</dt>
                <dd className="m-0 text-right font-medium">{project.role}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[var(--fg-muted)] shrink-0">Tools</dt>
                <dd className="m-0 text-right font-medium">{project.tools}</dd>
              </div>
              {project.year && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--fg-muted)] shrink-0">Year</dt>
                  <dd className="m-0 text-right font-medium tabular-nums">
                    {project.year}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="btn-primary flex-1 sm:flex-none"
              >
                Read full story
              </button>
            </div>
          </aside>

          {/* Column 2: Center Case Study Media Stack */}
          <div className="flex flex-col gap-6">
            {project.gallery.map((item, idx) => (
              <Fragment key={item.id}>
                <figure
                  ref={(el) => {
                    figureRefs.current[idx] = el;
                  }}
                  data-fig-idx={idx}
                  className="m-0 group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Open ${item.caption} in photo viewer`}
                    className="w-full block p-0 border border-[var(--border)] rounded-[4px] overflow-hidden bg-[var(--hover-fill)] cursor-zoom-in"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="w-full h-auto block"
                      style={
                        item.aspect === 'auto'
                          ? undefined
                          : { aspectRatio: item.aspect, objectFit: 'cover' }
                      }
                    />
                  </button>
                  <figcaption className="mt-2 flex items-center justify-between gap-4 t-label text-[var(--fg-muted)]">
                    <span>{item.caption}</span>
                    <span className="tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(project.gallery.length).padStart(2, '0')}
                    </span>
                  </figcaption>
                </figure>

                {/* TOP Live Website Button(s) — directly under the hero cover */}
                {idx === 0 && project.liveLinks && project.liveLinks.length > 0 && (
                  <div className="pt-1 pb-2">
                    <LiveLinksGroup
                      links={project.liveLinks}
                      projectTitle={project.title}
                      placement="top"
                    />
                  </div>
                )}
              </Fragment>
            ))}

            {/* BOTTOM Live Website Closing Block */}
            {project.liveLinks && project.liveLinks.length > 0 && (
              <div className="mt-8 pt-8 hairline-t flex flex-col gap-4">
                <span className="t-label text-[var(--fg-muted)]">
                  See it live
                </span>
                <LiveLinksGroup
                  links={project.liveLinks}
                  projectTitle={project.title}
                  placement="bottom"
                />
              </div>
            )}

            {/* Optional Bottom Case Study Video Block */}
            {project.videos && project.videos.length > 0 && (
              <CaseStudyVideoBlock videos={project.videos} />
            )}
          </div>

          {/* Column 3: Right Sticky Thumbnail Rail (Desktop) */}
          <aside className="hidden lg:flex flex-col gap-3 sticky top-24">
            <div className="flex items-center justify-between t-label text-[var(--fg-muted)] tabular-nums">
              <span>INDEX</span>
              <span>
                {String(activeMediaIdx + 1).padStart(2, '0')} /{' '}
                {String(project.gallery.length).padStart(2, '0')}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {project.gallery.map((item, idx) => {
                const isActive = idx === activeMediaIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToFigure(idx)}
                    aria-label={`Jump to section ${idx + 1}`}
                    className="p-0 rounded-[4px] overflow-hidden cursor-pointer bg-transparent transition-opacity"
                    style={{
                      border: isActive
                        ? '2px solid var(--accent)'
                        : '1px solid var(--border)',
                      opacity: isActive ? 1 : 0.55,
                    }}
                  >
                    <img
                      src={item.src}
                      alt=""
                      className="w-full aspect-[3/2] object-cover object-top block"
                    />
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </main>

      {/* Bottom Fanned Explore Carousel */}
      <ExploreCarousel projects={projects} currentSlug={project.slug} />

      {/* Overlays */}
      <StoryDrawer
        project={project}
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
      />
      <PhotoLightbox
        items={project.gallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(idx) => setLightboxIdx(idx)}
      />
    </>
  );
}
