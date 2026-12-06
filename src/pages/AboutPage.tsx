import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { aboutContent, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ProcessRingCanvas } from '../components/ProcessRingCanvas';

const SCROLL_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'stats', label: 'Stats' },
  { id: 'what-i-worked-on', label: 'What I worked on' },
  { id: 'my-approach', label: 'My approach' },
  { id: 'experience', label: 'Experience' },
  { id: 'whats-next', label: "What's next" },
];

export function AboutPage() {
  const { setNavbarState } = useNavbar();
  const [activeStep, setActiveStep] = useState(0);
  const portraitContainerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Gentle scroll parallax on the portrait frame (disabled under reduced motion)
  const { scrollYProgress } = useScroll({
    target: portraitContainerRef,
    offset: ['start end', 'end start'],
  });
  const portraitParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [14, -22]
  );

  useEffect(() => {
    document.title = `About — ${siteConfig.brandName}`;
    setNavbarState({ label: 'ABOUT', progress: 0.1, showProgress: true });
  }, [setNavbarState]);

  useEffect(() => {
    const onScroll = () => {
      const scrollMax = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollMax));

      let current = SCROLL_SECTIONS[0];
      for (const sec of SCROLL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            current = sec;
          }
        }
      }

      setNavbarState({
        label: current.label.toUpperCase(),
        progress: Math.max(0.05, progress),
        showProgress: true,
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [setNavbarState]);

  const currentStep = aboutContent.approach.steps[activeStep];

  const handleAboutScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('about');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <main className="page-shell">
      <div className="grid grid-cols-1 lg:grid-cols-[25%_minmax(0,75%)] items-start">
        {/* LEFT COLUMN (~25% on desktop, sticky full-height with thin vertical divider) */}
        <aside className="pt-24 sm:pt-28 pb-6 border-b border-[var(--border)] lg:border-b-0 lg:border-r lg:border-[var(--border)] lg:sticky lg:top-0 lg:h-[100dvh] lg:flex lg:flex-col lg:justify-between lg:pt-[96px] lg:pb-[34px] lg:pr-7">
          <div>
            <h1 className="t-h1 m-0">
              {aboutContent.nameLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="t-label text-[var(--fg-muted)] mt-4 mb-0">
              {aboutContent.subtitle}
            </p>
          </div>

          {/* Desktop Vertical Section Index (anchored at bottom of left column) */}
          <nav
            aria-label="Section index"
            className="hidden lg:block w-full mt-auto pt-8"
          >
            <ul className="m-0 p-0 list-none flex flex-col">
              {aboutContent.indexLinks.map((item) => {
                const isActive = item.id === 'about';
                const rowClass =
                  'w-full py-[8px] flex items-center justify-between text-[14px] leading-[1.4] tracking-[-0.01em] no-underline transition-opacity duration-200 border-t border-[var(--border)]';

                return (
                  <li key={item.id}>
                    {item.to.startsWith('#') ? (
                      <a
                        href={item.to}
                        onClick={handleAboutScrollTop}
                        aria-current={isActive ? 'page' : undefined}
                        className={rowClass}
                        style={{
                          color: 'var(--fg)',
                          opacity: isActive ? 1 : 0.45,
                          borderBottom: isActive ? '1px solid var(--fg)' : undefined,
                        }}
                      >
                        <span className={isActive ? 'font-medium' : 'font-normal'}>
                          {item.label}
                        </span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="w-[7px] h-[7px] bg-current shrink-0"
                          />
                        )}
                      </a>
                    ) : (
                      <Link
                        to={item.to}
                        className={`${rowClass} hover:!opacity-100 focus-visible:!opacity-100`}
                        style={{
                          color: 'var(--fg)',
                          opacity: 0.45,
                        }}
                      >
                        <span>{item.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Tablet & Mobile Compact Index Row */}
          <nav
            aria-label="Section index"
            className="flex lg:hidden flex-wrap items-center gap-x-5 gap-y-2 mt-5 pt-3.5 border-t border-[var(--border)]"
          >
            {aboutContent.indexLinks.map((item) => {
              const isActive = item.id === 'about';
              return item.to.startsWith('#') ? (
                <a
                  key={item.id}
                  href={item.to}
                  onClick={handleAboutScrollTop}
                  aria-current={isActive ? 'page' : undefined}
                  className="inline-flex items-center gap-2 text-[13px] font-medium no-underline"
                  style={{ color: 'var(--fg)', opacity: 1 }}
                >
                  <span
                    aria-hidden="true"
                    className="w-[6px] h-[6px] bg-current shrink-0"
                  />
                  <span>{item.label}</span>
                </a>
              ) : (
                <Link
                  key={item.id}
                  to={item.to}
                  className="inline-flex items-center text-[13px] no-underline transition-opacity hover:opacity-100"
                  style={{ color: 'var(--fg)', opacity: 0.52 }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* RIGHT 75% TRACK: Opening 2-Column Split (35% Text + 40% Portrait) + Lower Editorial Sections */}
        <div className="lg:pl-8 xl:pl-10 flex flex-col">
          {/* SECTION 01 — ABOUT OPENING (Middle 35% + Right 40% Portrait on Desktop) */}
          <section
            id="about"
            className="scroll-mt-24 pt-8 md:pt-10 lg:pt-[96px] pb-20 lg:pb-28 lg:min-h-[100dvh] flex flex-col"
          >
            <span className="t-label text-[var(--fg-muted)] block mb-6 md:mb-8 lg:mb-12">
              {aboutContent.intro.label}
            </span>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:grid-cols-[minmax(0,35fr)_minmax(0,40fr)] gap-8 md:gap-9 xl:gap-12 items-start">
              {/* MIDDLE COLUMN (~35%): Headline + 2 Short Paragraphs + 3-Row Facts Table */}
              <div className="order-2 md:order-1 flex flex-col min-w-0">
                <h2
                  className="m-0 font-normal tracking-[-0.035em] leading-[1.18] text-[var(--fg)]"
                  style={{
                    fontSize: 'clamp(24px, 2.08vw, 31px)',
                  }}
                >
                  {aboutContent.intro.heading}
                </h2>

                <div className="mt-6 flex flex-col gap-3.5 max-w-[540px]">
                  {aboutContent.intro.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="m-0 text-[15px] font-medium leading-[1.42] tracking-[-0.015em]"
                      style={{ color: 'var(--fg)', opacity: 0.78 }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* 3-Row Facts Table */}
                <dl className="mt-8 md:mt-10 m-0 border-t border-b border-[var(--border)] divide-y divide-[var(--border)] text-[14px] sm:text-[15px] tracking-[-0.015em]">
                  {aboutContent.intro.meta.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[var(--fg-muted)] font-medium shrink-0">
                        {row.label}
                      </dt>
                      <dd className="m-0 font-medium text-right text-[var(--fg)]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* RIGHT COLUMN (~40%): Full-Colour Portrait Frame (4:5 Mobile, 3:4 Tablet/Desktop) */}
              <motion.div
                ref={portraitContainerRef}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="order-1 md:order-2 w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-none border-0 shadow-none bg-[var(--hover-fill)]"
              >
                <motion.img
                  src={aboutContent.portrait.src}
                  alt={aboutContent.portrait.alt}
                  width={aboutContent.portrait.width}
                  height={aboutContent.portrait.height}
                  loading="lazy"
                  decoding="async"
                  style={{
                    y: portraitParallaxY,
                    objectPosition: '50% 18%',
                  }}
                  className="w-full h-full object-cover block scale-[1.06] will-change-transform"
                />
              </motion.div>
            </div>
          </section>

          {/* LOWER EDITORIAL SECTIONS */}
          <div className="flex flex-col gap-24 pb-12">
            {/* SECTION 02 — STATISTICS */}
            <section id="stats" className="scroll-mt-28 hairline-t pt-12">
              <div className="flex items-center justify-between mb-10">
                <span className="t-label text-[var(--fg-muted)]">
                  {aboutContent.stats.label}
                </span>
                <span className="t-label text-[var(--fg-muted)] tabular-nums">
                  0{aboutContent.stats.items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
                {aboutContent.stats.items.map((stat, idx) => (
                  <div key={stat.label} className="hairline-b pb-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="t-display leading-none">{stat.value}</div>
                      <span className="t-label text-[var(--fg-muted)] tabular-nums pt-1">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="t-body-sm text-[var(--fg-muted)] mt-5 mb-0">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 03 — AREAS OF WORK */}
            <section id="what-i-worked-on" className="scroll-mt-28 hairline-t pt-12">
              <div className="flex items-center justify-between mb-6">
                <span className="t-label text-[var(--fg-muted)]">
                  {aboutContent.areasOfWork.label}
                </span>
                <span className="t-label text-[var(--fg-muted)] tabular-nums">
                  0{aboutContent.areasOfWork.items.length}
                </span>
              </div>

              <h2 className="t-h2 m-0 mb-10 max-w-3xl">
                {aboutContent.areasOfWork.heading}
              </h2>

              <div className="hairline-t divide-y divide-[var(--border)]">
                {aboutContent.areasOfWork.items.map((area) => (
                  <div
                    key={area.number}
                    className="py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
                  >
                    <div className="md:col-span-5 flex items-baseline gap-4">
                      <span className="t-label text-[var(--fg-muted)] tabular-nums shrink-0">
                        {area.number}
                      </span>
                      <h3 className="t-h3 m-0">{area.title}</h3>
                    </div>

                    <div className="md:col-span-7 flex flex-col gap-4">
                      <p className="t-body-md font-normal m-0 leading-relaxed">
                        {area.description}
                      </p>
                      <p className="t-body-sm text-[var(--fg-muted)] m-0">
                        <span className="t-label text-[var(--fg)] mr-2">
                          Selected work:
                        </span>
                        {area.selectedWork}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 04 — MY APPROACH (Interactive Accordion + Canvas Ring) */}
            <section id="my-approach" className="scroll-mt-28 hairline-t pt-12">
              <div className="flex items-center justify-between mb-6">
                <span className="t-label text-[var(--fg-muted)]">
                  {aboutContent.approach.label}
                </span>
                <span className="t-label text-[var(--fg-muted)] tabular-nums">
                  0{aboutContent.approach.steps.length}
                </span>
              </div>

              <h2 className="t-h2 m-0 mb-10 max-w-3xl">
                {aboutContent.approach.heading}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_300px] gap-10 items-center">
                <div className="divide-y divide-[var(--border)] hairline-t hairline-b order-2 md:order-1">
                  {aboutContent.approach.steps.map((item, idx) => {
                    const isOpen = idx === activeStep;
                    return (
                      <div
                        key={item.step}
                        className="transition-opacity duration-400"
                        style={{ opacity: isOpen ? 1 : 0.36 }}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveStep(idx)}
                          aria-expanded={isOpen}
                          className="w-full py-5 flex items-baseline gap-4 text-left cursor-pointer bg-transparent border-0 text-inherit"
                        >
                          <span className="t-label tabular-nums shrink-0">
                            {item.step}
                          </span>
                          <span className="t-h4 m-0">{item.title}</span>
                        </button>
                        <div className="acc-grid" data-open={isOpen}>
                          <div className="acc-inner">
                            <p className="t-body-sm text-[var(--fg-muted)] pb-5 pl-8 m-0 leading-relaxed">
                              {item.summary}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="order-1 md:order-2 flex justify-center">
                  <ProcessRingCanvas
                    progress={currentStep.progress}
                    stepLabel={currentStep.step}
                    totalSteps={aboutContent.approach.steps.length}
                  />
                </div>
              </div>
            </section>

            {/* SECTION 05 — EXPERIENCE */}
            <section id="experience" className="scroll-mt-28 hairline-t pt-12">
              <span className="t-label text-[var(--fg-muted)] block mb-6">
                {aboutContent.experience.label}
              </span>

              <h2 className="t-h2 m-0 mb-10 max-w-3xl">
                {aboutContent.experience.heading}
              </h2>

              <div className="hairline-t pt-8 space-y-7">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                  <div className="md:col-span-7">
                    <h3 className="t-h3 m-0">{aboutContent.experience.role}</h3>
                    <p className="t-body-sm text-[var(--fg-muted)] mt-2 mb-0">
                      {aboutContent.experience.company}
                    </p>
                  </div>
                  <div className="md:col-span-5 md:text-right">
                    <span className="t-label text-[var(--fg-muted)] tabular-nums">
                      {aboutContent.experience.duration}
                    </span>
                  </div>
                </div>

                {/* Editorial 3-Month Timeline Bar */}
                <div className="space-y-2.5 pt-1">
                  <div className="relative h-5 w-full flex items-center">
                    <div className="w-full h-[1px] bg-[var(--border)]" />
                    <div
                      className="absolute left-0 right-0 h-[4px] rounded-[2px]"
                      style={{ backgroundColor: 'var(--fg)' }}
                    />
                    <span className="absolute left-0 w-2 h-2 rounded-full bg-[var(--fg)]" />
                    <span className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--fg)]" />
                    <span className="absolute right-0 w-2 h-2 rounded-full bg-[var(--fg)]" />
                  </div>
                  <div className="flex items-center justify-between t-label text-[var(--fg-muted)] tabular-nums">
                    {aboutContent.experience.timelineTicks.map((tick) => (
                      <span key={tick}>{tick}</span>
                    ))}
                  </div>
                </div>

                <p className="t-body-md font-normal text-[var(--fg-muted)] m-0 leading-relaxed max-w-2xl">
                  {aboutContent.experience.description}
                </p>
              </div>
            </section>

            {/* SECTION 06 — CLOSING */}
            <section id="whats-next" className="scroll-mt-28 hairline-t pt-12 pb-6">
              <span className="t-label text-[var(--fg-muted)] block mb-6">
                {aboutContent.closing.label}
              </span>

              <h2 className="t-h1 m-0 mb-8 max-w-3xl">
                {aboutContent.closing.heading}
              </h2>

              <div className="space-y-6 max-w-2xl">
                <p className="t-body-md font-normal text-[var(--fg-muted)] m-0 leading-relaxed">
                  {aboutContent.closing.paragraph}
                </p>
                <p className="t-body-lg m-0 font-medium">
                  {aboutContent.closing.punchline}
                </p>
              </div>

              <div className="mt-10">
                <Link to="/work" className="sweep-link t-body-sm font-medium">
                  Explore selected work →
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
