import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteContent';
import { useLiveClock } from '../hooks/useLiveClock';

export function Footer() {
  const clock = useLiveClock();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactLinkClass =
    'inline-block w-fit text-[13px] md:text-[14px] font-normal normal-case tracking-normal leading-[1.5] whitespace-nowrap text-[var(--fg)] no-underline hover:underline underline-offset-4 decoration-current/60 transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fg)] rounded-[2px]';

  return (
    <footer className="page-shell hairline-t pt-12 pb-10 mt-24">
      {/* Top label */}
      <div className="flex items-center justify-between mb-6">
        <span className="t-label">(CONTACT)</span>
        <span className="t-label text-[var(--fg-muted)]">SEND AN EMAIL</span>
      </div>

      {/* Clean Contact Links Pair (Email + Crafx Studio Website) */}
      <div
        data-footer-contact-links
        className="flex flex-col items-start gap-[10px] py-2"
      >
        <a
          href={`mailto:${siteConfig.email}`}
          className={contactLinkClass}
        >
          {siteConfig.email.toLowerCase()}
        </a>

        <a
          href={siteConfig.studioLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className={contactLinkClass}
        >
          {siteConfig.studioLink.label}
        </a>
      </div>

      {/* Full-width vertical tick-mark ruler */}
      <div
        aria-hidden="true"
        className="w-full h-5 flex items-end justify-between mt-6 mb-14 overflow-hidden"
      >
        {Array.from({ length: 73 }).map((_, idx) => (
          <span
            key={idx}
            className="w-[1px] shrink-0 bg-[var(--fg)]"
            style={{
              height: idx % 8 === 0 ? '14px' : '7px',
              opacity: idx % 8 === 0 ? 0.55 : 0.2,
            }}
          />
        ))}
      </div>

      {/* 2-Column Info Grid (Time + Pages) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pb-16 hairline-b">
        <div>
          <p className="t-label text-[var(--fg-muted)] mb-3">Time</p>
          <p className="t-body-sm tabular-nums">{clock.timeString}</p>
          <p className="t-body-sm text-[var(--fg-muted)]">{clock.statusText}</p>
        </div>

        <div>
          <p className="t-label text-[var(--fg-muted)] mb-3">Pages</p>
          <ul className="m-0 p-0 list-none space-y-1.5 t-body-sm">
            <li>
              <Link to="/work" className="sweep-link">
                Work
              </Link>
            </li>
            <li>
              <Link to="/about" className="sweep-link">
                About
              </Link>
            </li>
            <li>
              <Link to="/logbook" className="sweep-link">
                Logbook
              </Link>
            </li>
            <li>
              <Link to="/takeaway" className="sweep-link">
                Takeaway
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="pt-6 flex items-center justify-between gap-4 t-body-sm text-[var(--fg-muted)]">
        <span>{siteConfig.copyright}</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="sweep-link text-[var(--fg)] bg-transparent border-0 p-0"
        >
          Back to top
        </button>
      </div>
    </footer>
  );
}
