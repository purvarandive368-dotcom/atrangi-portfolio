import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useNavbar } from '../context/NavbarContext';
import { useLiveClock } from '../hooks/useLiveClock';
import { projects, siteConfig } from '../data/siteContent';

const NAV_ITEMS = [
  { label: 'WORK', to: '/work', count: projects.length },
  { label: 'ABOUT', to: '/about' },
  { label: 'LOGBOOK', to: '/logbook' },
  { label: 'TAKEAWAY', to: '/takeaway' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { label, progress, showProgress, menuOpen, setMenuOpen } = useNavbar();
  const clock = useLiveClock();
  const location = useLocation();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setMenuOpen]);

  return (
    <>
      {/* Fullscreen frosted veil when menu is open */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="nb-veil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40"
            style={{
              backdropFilter: 'blur(8px) brightness(0.76)',
              WebkitBackdropFilter: 'blur(8px) brightness(0.76)',
              backgroundColor: 'rgba(0, 0, 0, 0.12)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating 3-tile header + expandable drawer */}
      <header
        data-navbar
        className="fixed left-1/2 -translate-x-1/2 z-50 transition-[width] duration-400"
        style={{
          top: 'var(--nb-top)',
          width: menuOpen
            ? 'min(calc(100vw - 24px), var(--nb-w-open))'
            : 'min(calc(100vw - 24px), var(--nb-w))',
          transitionTimingFunction: 'var(--ease-expo)',
        }}
      >
        <div
          className="grid items-stretch"
          style={{
            gridTemplateColumns: 'auto minmax(0, 1fr) auto',
            gap: 'var(--nb-gap)',
            height: 'var(--nb-h)',
          }}
        >
          {/* Left Tile: Brand Wordmark -> Home */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-label={`${siteConfig.brandName} Home`}
            className="flex items-center gap-2 px-3.5 rounded-[4px] select-none transition-opacity hover:opacity-90 no-underline"
            style={{
              backgroundColor: 'var(--nb-bg)',
              color: 'var(--nb-fg)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
            }}
          >
            <svg
              width="20"
              height="15"
              viewBox="0 0 24 18"
              fill="none"
              aria-hidden="true"
            >
              <rect x="1" y="3" width="3" height="12" rx="0.75" fill="currentColor" opacity="0.55" />
              <rect x="6" y="1" width="12" height="16" rx="1" fill="currentColor" />
              <rect x="20" y="3" width="3" height="12" rx="0.75" fill="currentColor" opacity="0.55" />
            </svg>
            <span className="text-[13px] font-semibold tracking-[-0.03em]">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Center Tile: Context Label + Progress Bar + Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="relative flex items-center justify-center px-3 rounded-[4px] overflow-hidden cursor-pointer select-none"
            style={{
              backgroundColor: 'var(--nb-bg)',
              color: 'var(--nb-fg)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
            }}
          >
            <span className="t-label truncate">{label}</span>
            {showProgress && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] origin-left transition-transform duration-300"
                style={{
                  backgroundColor: 'var(--nb-fg)',
                  opacity: 0.55,
                  transform: `scaleX(${Math.max(0.02, Math.min(1, progress))})`,
                }}
              />
            )}
          </button>

          {/* Right Tile: Theme Toggle + Menu Toggle */}
          <div
            className="flex items-center px-1 rounded-[4px]"
            style={{
              backgroundColor: 'var(--nb-bg)',
              color: 'var(--nb-fg)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
            }}
          >
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch between light and dark"
              title="Switch between light and dark"
              className="w-[34px] h-[34px] flex items-center justify-center rounded-[3px] cursor-pointer transition-colors hover:bg-[var(--nb-hover)]"
            >
              {theme === 'light' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close the menu' : 'Open the menu'}
              aria-expanded={menuOpen}
              className="w-[34px] h-[34px] flex items-center justify-center rounded-[3px] cursor-pointer transition-colors hover:bg-[var(--nb-hover)]"
            >
              <span className="relative w-[16px] h-[10px] block">
                <span
                  className="absolute left-0 right-0 h-[1.5px] bg-current transition-transform duration-300"
                  style={{
                    top: menuOpen ? '4px' : '1px',
                    transform: menuOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  }}
                />
                <span
                  className="absolute left-0 right-0 h-[1.5px] bg-current transition-transform duration-300"
                  style={{
                    bottom: menuOpen ? '4.5px' : '1px',
                    transform: menuOpen ? 'rotate(-45deg)' : 'rotate(0deg)',
                  }}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Expanded Frosted Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              data-nb-nav
              aria-label="Primary navigation"
              initial={{ opacity: 0, y: -8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.34, ease: [0.7, 0, 0.2, 1] }}
              className="mt-[4px] rounded-[4px] overflow-hidden"
              style={{
                backgroundColor: 'var(--nb-bg)',
                color: 'var(--nb-fg)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
              }}
            >
              {/* Primary Navigation Links */}
              <div
                className="px-4 py-5 flex flex-col gap-1"
                style={{ borderBottom: '1px solid var(--nb-border)' }}
                onMouseLeave={() => setHoveredNav(null)}
              >
                {NAV_ITEMS.map((item) => {
                  const isCurrent =
                    location.pathname === item.to ||
                    (item.to !== '/' && location.pathname.startsWith(item.to + '/'));
                  const dimmed = hoveredNav !== null && hoveredNav !== item.to;

                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onMouseEnter={() => setHoveredNav(item.to)}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-start gap-1.5 py-0.5 font-bold uppercase tracking-[-0.05em] leading-[1.05] transition-opacity duration-250 text-[30px] max-[520px]:text-[24px] no-underline text-inherit"
                      style={{
                        opacity: dimmed ? 0.35 : 1,
                      }}
                    >
                      <span>{item.label}</span>
                      {typeof item.count === 'number' && (
                        <sup className="text-[12px] font-semibold tracking-normal top-[0.55em] opacity-60">
                          {item.count}
                        </sup>
                      )}
                      {isCurrent && (
                        <span
                          className="ml-auto self-center w-1.5 h-1.5 rounded-[1px]"
                          style={{ backgroundColor: 'var(--nb-fg)' }}
                          aria-label="Current page"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Footer Strip: Live IST Clock + Email & Studio Links */}
              <div className="px-4 pt-3.5 pb-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[-0.02em]">
                  <span className="opacity-60">LOCAL TIME</span>
                  <span className="tabular-nums opacity-85 whitespace-nowrap">
                    {clock.timeString}
                  </span>
                </div>

                <div
                  data-nb-contact-links
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5"
                >
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[14px] max-[520px]:text-[13px] font-medium tracking-[-0.015em] leading-[1.5] whitespace-nowrap text-inherit no-underline hover:underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current rounded-[2px]"
                  >
                    {siteConfig.email.toLowerCase()}
                  </a>
                  <a
                    href={siteConfig.studioLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] max-[520px]:text-[13px] font-medium tracking-[-0.015em] leading-[1.5] whitespace-nowrap text-inherit no-underline hover:underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current rounded-[2px]"
                  >
                    {siteConfig.studioLink.label}
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
