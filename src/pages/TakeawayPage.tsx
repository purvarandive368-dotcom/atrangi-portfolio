import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteContent';
import { takeawayContent } from '../data/takeawayContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';

const SECTIONS = [
  { id: 'takeaways-intro', label: 'TAKEAWAYS' },
  { id: 'my-takeaways', label: '10 LESSONS' },
  { id: 'memories', label: 'MEMORIES' },
  { id: 'until-next-time', label: 'UNTIL NEXT TIME' },
];

export function TakeawayPage() {
  const { setNavbarState } = useNavbar();
  const [hoveredStatement, setHoveredStatement] = useState<string | null>(null);
  const [revealedPhotos, setRevealedPhotos] = useState<Record<string, boolean>>({});
  const [allColour, setAllColour] = useState(false);

  useEffect(() => {
    document.title = `Takeaway — ${siteConfig.brandName}`;
    setNavbarState({ label: 'TAKEAWAY', progress: 0.05, showProgress: true });
  }, [setNavbarState]);

  useEffect(() => {
    const onScroll = () => {
      const scrollMax = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0.05, window.scrollY / scrollMax));

      let current = SECTIONS[0];
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = sec;
        }
      }
      setNavbarState({
        label: current.label,
        progress,
        showProgress: true,
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [setNavbarState]);

  const togglePhotoColour = (id: string) => {
    setRevealedPhotos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main id="takeaway" className="page-shell pt-28 sm:pt-36">
      {/* SECTION 01 — INTRODUCTION (Pinterest-inspired extreme scale contrast & airy whitespace) */}
      <section id="takeaways-intro" className="scroll-mt-28 pb-20 sm:pb-28 hairline-b">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 sm:mb-14">
          <span className="t-label text-[var(--fg-muted)]">
            {takeawayContent.intro.label}
          </span>
          <span className="t-label text-[var(--fg-muted)] tabular-nums">
            CRAFX STUDIO · 10 LESSONS · 12 IMAGES
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="t-h1 m-0 leading-[0.9]">
              <ScrambleText text={takeawayContent.intro.heading.toUpperCase()} />
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="t-body-md font-normal text-[var(--fg-muted)] m-0 leading-relaxed">
              {takeawayContent.intro.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02 — MY TAKEAWAYS (10 Editorial One-Line Statements) */}
      <section id="my-takeaways" className="scroll-mt-28 py-20 sm:py-28 hairline-b">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-3">
            <span className="t-label text-[var(--fg-muted)]">
              {takeawayContent.statementsLabel}
            </span>
            <div className="t-display leading-none tabular-nums">10</div>
            <span className="t-label text-[var(--fg-muted)]">
              NOTES FROM THREE MONTHS
            </span>
          </div>

          <div
            className="lg:col-span-9 takeaway-list hairline-t divide-y divide-[var(--border)]"
            data-hovered={hoveredStatement !== null}
            onMouseLeave={() => setHoveredStatement(null)}
          >
            {takeawayContent.statements.map((item) => {
              const isActive = hoveredStatement === item.number;
              return (
                <div
                  key={item.number}
                  data-active={isActive}
                  onMouseEnter={() => setHoveredStatement(item.number)}
                  className="takeaway-item py-6 sm:py-7 grid grid-cols-[44px_minmax(0,1fr)] sm:grid-cols-[72px_minmax(0,1fr)] gap-4 items-baseline"
                  style={{
                    transform: isActive ? 'translateX(6px)' : 'translateX(0px)',
                  }}
                >
                  <span className="t-label text-[var(--fg-muted)] tabular-nums">
                    {item.number}
                  </span>
                  <p className="t-body-lg m-0 leading-snug tracking-[-0.03em]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — INTERNSHIP PHOTO GALLERY (Uniform Equal-Size Grid · B&W -> Colour) */}
      <section id="memories" className="scroll-mt-28 py-20 sm:py-28 hairline-b">
        {/* Pinterest-inspired Exhibition Header: Giant Index Numeral + Giant Uppercase Title + Micro Meta */}
        <div className="flex flex-col gap-6 mb-14 sm:mb-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="t-label text-[var(--fg-muted)]">
              {takeawayContent.gallery.label}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <span className="t-label text-[var(--fg-muted)]">
                {takeawayContent.gallery.metaNote}
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = !allColour;
                  setAllColour(next);
                  if (!next) setRevealedPhotos({});
                }}
                data-active={allColour}
                className="pill-btn"
              >
                {allColour ? 'Show in B&W' : 'Reveal all colour'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pt-2">
            <span
              aria-hidden="true"
              className="font-bold uppercase leading-[0.82] tracking-[-0.05em] tabular-nums select-none text-[clamp(56px,11vw,150px)]"
            >
              {takeawayContent.gallery.displayCount}
            </span>
            <h2 className="font-bold uppercase leading-[0.82] tracking-[-0.05em] m-0 select-none text-[clamp(46px,10.5vw,150px)]">
              {takeawayContent.gallery.displayTitle}
            </h2>
          </div>
        </div>

        {/* Strict Uniform Equal-Dimension Multi-Column Gallery (All 12 Photos Identical Size) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {takeawayContent.gallery.photos.map((photo) => {
            const isRevealed = allColour || !!revealedPhotos[photo.id];
            return (
              <figure key={photo.id} className="m-0 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => togglePhotoColour(photo.id)}
                  aria-pressed={isRevealed}
                  aria-label={`${photo.alt} — tap to toggle colour`}
                  data-revealed={isRevealed}
                  className="memory-tile group relative block w-full aspect-square overflow-hidden p-0 border border-[var(--border)] bg-[var(--hover-fill)] cursor-pointer focus-visible:outline-1"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="memory-photo w-full h-full object-cover block"
                    style={{ objectPosition: photo.objectPosition }}
                  />
                </button>

                <figcaption className="flex items-center justify-between gap-3 t-label text-[var(--fg-muted)]">
                  <span className="tabular-nums">
                    {photo.indexLabel} / {takeawayContent.gallery.displayCount}
                  </span>
                  <span className="opacity-70">
                    {isRevealed ? 'COLOUR' : 'B&W'}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* SECTION 04 — CLOSING SECTION */}
      <section id="until-next-time" className="scroll-mt-28 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <span className="t-label text-[var(--fg-muted)] block mb-6">
              {takeawayContent.closing.label}
            </span>
            <h2 className="t-h1 m-0 leading-[0.9]">
              {takeawayContent.closing.heading}
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8">
            <p className="t-body-md font-normal text-[var(--fg-muted)] m-0 leading-relaxed">
              {takeawayContent.closing.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 t-body-sm font-medium">
              <Link to="/work" className="sweep-link">
                Explore the work →
              </Link>
              <Link to="/logbook" className="sweep-link">
                Read the logbook →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
