import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { aboutContent, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';
import { ProcessRingCanvas } from '../components/ProcessRingCanvas';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'stats', label: 'Stats' },
  { id: 'what-i-worked-on', label: 'What I worked on' },
  { id: 'my-approach', label: 'My approach' },
  { id: 'experience', label: 'Experience' },
  { id: 'whats-next', label: "What's next" },
];

export function AboutPage() {
  const { setNavbarState } = useNavbar();
  const [activeSection, setActiveSection] = useState('about');
  const [activeStep, setActiveStep] = useState(0);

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

      let current = SECTIONS[0];
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            current = sec;
          }
        }
      }
      setActiveSection(current.id);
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

  return (
    <main className="page-shell pt-28 sm:pt-32">
      <div className="grid grid-cols-1 lg:grid-cols-[306px_minmax(0,1fr)] gap-12 xl:gap-16 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="lg:sticky lg:top-24 pb-8 lg:pb-0 hairline-b lg:border-b-0">
          <h1 className="t-h1 m-0">
            <ScrambleText text={siteConfig.designerName.toUpperCase()} />
          </h1>
          <p className="t-label text-[var(--fg-muted)] mt-4 mb-0">
            {siteConfig.designerRole}
          </p>

          <nav
            aria-label="On this page"
            className="hidden lg:block mt-10 pt-6 hairline-t"
          >
            <span className="t-label text-[var(--fg-muted)] block mb-3">
              On this page
            </span>
            <ul className="m-0 p-0 list-none flex flex-col gap-2">
              {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-center gap-2.5 t-body-sm no-underline transition-opacity duration-200"
                      style={{
                        color: 'var(--fg)',
                        opacity: isActive ? 1 : 0.42,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-[1px] bg-current transition-transform duration-200"
                        style={{
                          transform: isActive ? 'scale(1)' : 'scale(0)',
                        }}
                      />
                      <span>{sec.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Right Editorial Content Column: 6 Ordered Sections */}
        <div className="flex flex-col gap-24">
          {/* SECTION 01 — INTRODUCTION */}
          <section id="about" className="scroll-mt-28">
            <span className="t-label text-[var(--fg-muted)] block mb-6">
              {aboutContent.intro.label}
            </span>

            <h2 className="t-h2 m-0 mb-10 max-w-3xl">
              {aboutContent.intro.heading}
            </h2>

            <div className="space-y-6 max-w-2xl mb-12">
              <p className="t-body-lg m-0 leading-snug">
                {aboutContent.intro.paragraphs[0]}
              </p>
              <p className="t-body-md text-[var(--fg-muted)] font-normal m-0 leading-relaxed">
                {aboutContent.intro.paragraphs[1]}
              </p>
            </div>

            <dl className="m-0 hairline-t divide-y divide-[var(--border)] t-body-sm">
              {aboutContent.intro.meta.map((row) => (
                <div key={row.label} className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[var(--fg-muted)]">{row.label}</dt>
                  <dd className="m-0 font-medium text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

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
    </main>
  );
}
