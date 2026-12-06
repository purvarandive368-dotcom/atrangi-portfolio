import { useEffect, useMemo, useState } from 'react';
import { siteConfig } from '../data/siteContent';
import {
  logbookDepartments,
  logbookDevelopment,
  logbookOverview,
  logbookTasksPerformed,
  logbookWeeks,
} from '../data/logbookContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';

type MonthFilter = 'All' | 'Sep' | 'Oct' | 'Nov' | 'Dec';
const MONTH_FILTERS: Array<{ id: MonthFilter; label: string }> = [
  { id: 'All', label: 'All weeks' },
  { id: 'Sep', label: 'September' },
  { id: 'Oct', label: 'October' },
  { id: 'Nov', label: 'November' },
  { id: 'Dec', label: 'December' },
];

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'weekly-log', label: 'Weekly log' },
  { id: 'departments', label: 'Departments' },
  { id: 'tasks-performed', label: 'Tasks performed' },
  { id: 'skills-development', label: 'Skills & growth' },
];

export function LogbookPage() {
  const { setNavbarState } = useNavbar();
  const [activeSection, setActiveSection] = useState('overview');
  const [monthFilter, setMonthFilter] = useState<MonthFilter>('All');
  const [openWeeks, setOpenWeeks] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    for (const w of logbookWeeks) initial[w.weekNumber] = true;
    return initial;
  });

  useEffect(() => {
    document.title = `Logbook — ${siteConfig.brandName}`;
    setNavbarState({ label: 'LOGBOOK', progress: 0.05, showProgress: true });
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
      setActiveSection(current.id);
      setNavbarState({
        label: current.id === 'overview' ? 'LOGBOOK' : current.label.toUpperCase(),
        progress,
        showProgress: true,
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [setNavbarState]);

  const filteredWeeks = useMemo(() => {
    if (monthFilter === 'All') return logbookWeeks;
    return logbookWeeks.filter((w) => w.months.includes(monthFilter));
  }, [monthFilter]);

  const allExpanded = filteredWeeks.every((w) => openWeeks[w.weekNumber]);

  const toggleWeek = (weekNum: number) => {
    setOpenWeeks((prev) => ({ ...prev, [weekNum]: !prev[weekNum] }));
  };

  const toggleAllVisible = () => {
    const nextState = !allExpanded;
    setOpenWeeks((prev) => {
      const updated = { ...prev };
      for (const w of filteredWeeks) updated[w.weekNumber] = nextState;
      return updated;
    });
  };

  const jumpToWeek = (weekNum: number) => {
    setMonthFilter('All');
    setOpenWeeks((prev) => ({ ...prev, [weekNum]: true }));
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`week-${weekNum}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const totalEntriesCount = useMemo(
    () => logbookWeeks.reduce((acc, w) => acc + w.entries.length, 0),
    []
  );

  return (
    <main id="logbook" className="page-shell pt-28 sm:pt-32">
      <div className="grid grid-cols-1 lg:grid-cols-[296px_minmax(0,1fr)] gap-12 xl:gap-16 items-start">
        {/* Left Sticky Editorial Sidebar */}
        <aside className="lg:sticky lg:top-24 pb-8 lg:pb-0 hairline-b lg:border-b-0">
          <span className="t-label text-[var(--fg-muted)] block mb-3">
            (INTERNSHIP LOGBOOK)
          </span>
          <h1 className="t-h1 m-0">
            <ScrambleText text="LOGBOOK" />
          </h1>
          <p className="t-label text-[var(--fg-muted)] mt-4 mb-0">
            {logbookOverview.role} · {logbookOverview.duration}
          </p>

          {/* Compact Telemetry */}
          <div className="mt-6 pt-5 hairline-t grid grid-cols-3 gap-3">
            <div>
              <span className="block font-bold text-[22px] tracking-[-0.04em] leading-none tabular-nums">
                {logbookOverview.totalWeeks}
              </span>
              <span className="t-label text-[var(--fg-muted)] block mt-1">
                Weeks
              </span>
            </div>
            <div>
              <span className="block font-bold text-[22px] tracking-[-0.04em] leading-none tabular-nums">
                {logbookOverview.totalWorkingDaysLogged}
              </span>
              <span className="t-label text-[var(--fg-muted)] block mt-1">
                Days
              </span>
            </div>
            <div>
              <span className="block font-bold text-[22px] tracking-[-0.04em] leading-none tabular-nums">
                {logbookOverview.totalHoursShort}
              </span>
              <span className="t-label text-[var(--fg-muted)] block mt-1">
                Hours
              </span>
            </div>
          </div>

          {/* Sticky On-This-Page Anchors */}
          <nav
            aria-label="Logbook sections"
            className="hidden lg:block mt-8 pt-6 hairline-t"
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

            {/* Quick Week Jump Strip */}
            <div className="mt-7 pt-5 hairline-t">
              <span className="t-label text-[var(--fg-muted)] block mb-3">
                Jump to week
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {logbookWeeks.map((w) => (
                  <button
                    key={w.weekNumber}
                    type="button"
                    onClick={() => jumpToWeek(w.weekNumber)}
                    className="h-7 rounded-[4px] border border-[var(--border)] bg-transparent text-[var(--fg)] text-[11px] font-semibold tabular-nums cursor-pointer hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors"
                  >
                    W{String(w.weekNumber).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </aside>

        {/* Right Editorial Content Column */}
        <div className="flex flex-col gap-24 min-w-0">
          {/* 1. (OVERVIEW) */}
          <section id="overview" className="scroll-mt-28">
            <span className="t-label text-[var(--fg-muted)] block mb-6">
              (INTERNSHIP OVERVIEW)
            </span>
            <h2 className="t-h2 m-0 mb-10 max-w-3xl">
              Fourteen weeks of daily work at Crafx Studio.
            </h2>

            {/* Key Stats Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-10 mb-10 hairline-b">
              <div>
                <div className="t-h1 leading-none tabular-nums">
                  {logbookOverview.totalWeeks}
                </div>
                <p className="t-body-sm text-[var(--fg-muted)] mt-3 mb-0">
                  Weeks documented (Sep – Dec 2026)
                </p>
              </div>
              <div>
                <div className="t-h1 leading-none tabular-nums">
                  {logbookOverview.totalWorkingDaysLogged}
                </div>
                <p className="t-body-sm text-[var(--fg-muted)] mt-3 mb-0">
                  {logbookOverview.totalDaysLoggedLabel}
                </p>
              </div>
              <div>
                <div className="t-h1 leading-none tabular-nums">
                  {logbookOverview.totalHoursWorked}
                </div>
                <p className="t-body-sm text-[var(--fg-muted)] mt-3 mb-0">
                  Total hours worked
                </p>
              </div>
            </div>

            {/* Internship Profile Ledger */}
            <dl className="m-0 hairline-t divide-y divide-[var(--border)] t-body-sm">
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[var(--fg-muted)]">Intern</dt>
                <dd className="m-0 font-medium sm:text-right">
                  {logbookOverview.studentName}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[var(--fg-muted)]">Institution</dt>
                <dd className="m-0 font-medium sm:text-right">
                  {logbookOverview.institution}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[var(--fg-muted)]">Course &amp; Year</dt>
                <dd className="m-0 font-medium sm:text-right">
                  {logbookOverview.course} · {logbookOverview.semesterYear}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[var(--fg-muted)]">Organisation</dt>
                <dd className="m-0 font-medium sm:text-right">
                  {logbookOverview.organisation}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[var(--fg-muted)]">Internship Role</dt>
                <dd className="m-0 font-medium sm:text-right">
                  {logbookOverview.roleDetails}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[var(--fg-muted)]">Duration</dt>
                <dd className="m-0 font-medium sm:text-right tabular-nums">
                  {logbookOverview.duration}
                </dd>
              </div>
            </dl>
          </section>

          {/* 2. (WEEKLY LOGBOOK — ALL 13 WEEKS & EVERY DAILY ENTRY) */}
          <section id="weekly-log" className="scroll-mt-28 hairline-t pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <span className="t-label text-[var(--fg-muted)]">
                (DAILY &amp; WEEKLY LOGBOOK)
              </span>
              <span className="t-label text-[var(--fg-muted)] tabular-nums">
                {logbookWeeks.length} WEEKS · {totalEntriesCount} LOGGED ROWS
              </span>
            </div>

            <h2 className="t-h2 m-0 mb-8 max-w-3xl">
              Chronological record of daily tasks and learnings.
            </h2>

            {/* Filter & Expand/Collapse Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 hairline-b">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter logbook by month">
                {MONTH_FILTERS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMonthFilter(m.id)}
                    data-active={monthFilter === m.id}
                    className="pill-btn"
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleAllVisible}
                className="pill-btn"
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            </div>

            {/* Weekly Accordion List */}
            <div className="divide-y divide-[var(--border)]">
              {filteredWeeks.map((week) => {
                const isOpen = !!openWeeks[week.weekNumber];
                return (
                  <article
                    key={week.weekNumber}
                    id={`week-${week.weekNumber}`}
                    className="scroll-mt-28"
                  >
                    <button
                      type="button"
                      onClick={() => toggleWeek(week.weekNumber)}
                      aria-expanded={isOpen}
                      className="w-full py-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-0 text-inherit group"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 min-w-0">
                        <span className="t-h3 m-0 tabular-nums">
                          Week {String(week.weekNumber).padStart(2, '0')}
                        </span>
                        <span className="t-body-sm text-[var(--fg-muted)] tabular-nums">
                          {week.dateRange}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="t-label text-[var(--fg-muted)] hidden sm:inline">
                          {week.workingDaysLabel}
                        </span>
                        <span className="px-2.5 py-1 rounded-[4px] border border-[var(--border)] t-label tabular-nums">
                          {week.totalHours}
                        </span>
                        <span
                          className="w-5 h-5 flex items-center justify-center relative shrink-0"
                          aria-hidden="true"
                        >
                          <span className="block w-3.5 h-[1.5px] bg-current" />
                          <span
                            className="block w-[1.5px] h-3.5 bg-current absolute transition-transform duration-300"
                            style={{ transform: isOpen ? 'scaleY(0)' : 'scaleY(1)' }}
                          />
                        </span>
                      </div>
                    </button>

                    <div className="acc-grid" data-open={isOpen}>
                      <div className="acc-inner">
                        <div className="pb-8 space-y-3">
                          {week.entries.map((entry) => (
                            <div
                              key={`${week.weekNumber}-${entry.date}`}
                              className="rounded-[4px] border border-[var(--border)] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start"
                              style={{
                                backgroundColor: entry.isHoliday
                                  ? 'transparent'
                                  : 'var(--hover-fill)',
                                opacity: entry.isHoliday ? 0.65 : 1,
                              }}
                            >
                              {/* Date / Day / Hours Column */}
                              <div className="md:col-span-3 flex flex-row md:flex-col items-baseline md:items-start justify-between gap-2 pb-3 md:pb-0 hairline-b md:border-b-0">
                                <div>
                                  <div className="t-h6 m-0 tabular-nums">
                                    {entry.date}
                                  </div>
                                  <div className="t-label text-[var(--fg-muted)] mt-0.5">
                                    {entry.day}
                                  </div>
                                </div>
                                <span className="t-label text-[var(--fg-muted)] md:mt-3 tabular-nums">
                                  {entry.isHoliday ? 'HOLIDAY' : entry.hours}
                                </span>
                              </div>

                              {/* Assignment & Learning Columns */}
                              <div className="md:col-span-9 space-y-4">
                                <div>
                                  <span className="t-label text-[var(--fg-muted)] block mb-1.5">
                                    Work Completed
                                  </span>
                                  <p className="t-body-sm m-0 leading-relaxed text-[var(--fg)]">
                                    {entry.work}
                                  </p>
                                </div>

                                {!entry.isHoliday && (
                                  <div className="pt-3.5 hairline-t">
                                    <span className="t-label text-[var(--fg-muted)] block mb-1.5">
                                      Learning &amp; Observations
                                    </span>
                                    <p className="t-body-sm m-0 leading-relaxed text-[var(--fg-muted)]">
                                      {entry.learning}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}

                          <div className="pt-2 flex items-center justify-between t-label text-[var(--fg-muted)] tabular-nums px-1">
                            <span>
                              WEEK {String(week.weekNumber).padStart(2, '0')} TOTAL
                            </span>
                            <span>
                              {week.workingDaysLabel.toUpperCase()} · {week.totalHours}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 3. (DEPARTMENTS — WORK LOG SUMMARY) */}
          <section id="departments" className="scroll-mt-28 hairline-t pt-12">
            <div className="flex items-center justify-between mb-6">
              <span className="t-label text-[var(--fg-muted)]">
                (WORK LOG SUMMARY · DEPARTMENTS)
              </span>
              <span className="t-label text-[var(--fg-muted)] tabular-nums">
                0{logbookDepartments.length}
              </span>
            </div>

            <h2 className="t-h2 m-0 mb-10 max-w-3xl">
              Departments and project areas covered.
            </h2>

            <div className="hairline-t divide-y divide-[var(--border)]">
              {logbookDepartments.map((dept, idx) => (
                <div
                  key={dept.name}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4">
                    <span className="t-label text-[var(--fg-muted)] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <h3 className="t-h4 m-0">{dept.name}</h3>
                  </div>
                  <p className="md:col-span-7 t-body-sm text-[var(--fg-muted)] m-0 leading-relaxed">
                    {dept.sections}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. (TASKS PERFORMED) */}
          <section id="tasks-performed" className="scroll-mt-28 hairline-t pt-12">
            <div className="flex items-center justify-between mb-6">
              <span className="t-label text-[var(--fg-muted)]">
                (TASKS PERFORMED)
              </span>
              <span className="t-label text-[var(--fg-muted)] tabular-nums">
                0{logbookTasksPerformed.length}
              </span>
            </div>

            <div className="hairline-t divide-y divide-[var(--border)]">
              {logbookTasksPerformed.map((task) => (
                <div
                  key={task.title}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
                >
                  <div className="md:col-span-4 t-h5 m-0">{task.title}</div>
                  <p className="md:col-span-8 t-body-sm text-[var(--fg-muted)] m-0 leading-relaxed">
                    {task.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. (SKILLS, KNOWLEDGE & PERSONAL DEVELOPMENT) */}
          <section id="skills-development" className="scroll-mt-28 hairline-t pt-12 pb-6">
            <span className="t-label text-[var(--fg-muted)] block mb-6">
              (SKILLS, KNOWLEDGE &amp; PERSONAL DEVELOPMENT)
            </span>

            <h2 className="t-h2 m-0 mb-10 max-w-3xl">
              Practical skills, theory, and studio growth.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-[4px] border border-[var(--border)] p-6 space-y-5">
                <span className="t-label text-[var(--fg-muted)] block">
                  01 · Skills (Practical)
                </span>
                <ul className="m-0 p-0 list-none divide-y divide-[var(--border)] t-body-sm">
                  {logbookDevelopment.skills.map((item) => (
                    <li key={item} className="py-3 first:pt-0 last:pb-0 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[4px] border border-[var(--border)] p-6 space-y-5">
                <span className="t-label text-[var(--fg-muted)] block">
                  02 · Knowledge (Theoretical)
                </span>
                <ul className="m-0 p-0 list-none divide-y divide-[var(--border)] t-body-sm">
                  {logbookDevelopment.knowledge.map((item) => (
                    <li key={item} className="py-3 first:pt-0 last:pb-0 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[4px] border border-[var(--border)] p-6 space-y-5">
                <span className="t-label text-[var(--fg-muted)] block">
                  03 · Development (Personal)
                </span>
                <ul className="m-0 p-0 list-none divide-y divide-[var(--border)] t-body-sm">
                  {logbookDevelopment.personalDevelopment.map((item) => (
                    <li key={item} className="py-3 first:pt-0 last:pb-0 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
