import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteContent';
import { useLiveClock } from '../hooks/useLiveClock';

// Minimal 5x7 dot-matrix bitmap font for uppercase email characters & digits
const GLYPHS_5X7: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '@': ['01110', '10001', '10111', '10101', '10111', '10000', '01110'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
};

function DotMatrixEmail({ text }: { text: string }) {
  const { dots, cols } = useMemo(() => {
    const upper = text.toUpperCase();
    const out: Array<{ x: number; y: number }> = [];
    let cursorX = 0;
    for (const ch of upper) {
      const grid = GLYPHS_5X7[ch] ?? GLYPHS_5X7[' '];
      const w = grid[0].length;
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < w; c++) {
          if (grid[r][c] === '1') {
            out.push({ x: cursorX + c, y: r });
          }
        }
      }
      cursorX += w + 1;
    }
    return { dots: out, cols: Math.max(1, cursorX - 1) };
  }, [text]);

  const cell = 10;
  const width = cols * cell;
  const height = 7 * cell;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto block"
      role="img"
      aria-label={text}
    >
      {dots.map((d, i) => (
        <rect
          key={i}
          x={d.x * cell + 1.1}
          y={d.y * cell + 1.1}
          width={cell - 2.2}
          height={cell - 2.2}
          rx={1.5}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function Footer() {
  const clock = useLiveClock();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="page-shell hairline-t pt-12 pb-10 mt-24">
      {/* Top label */}
      <div className="flex items-center justify-between mb-6">
        <span className="t-label">(CONTACT)</span>
        <span className="t-label text-[var(--fg-muted)]">SEND AN EMAIL</span>
      </div>

      {/* Interactive Dot-Matrix Email Hero (mailto link) */}
      <a
        href={`mailto:${siteConfig.email}`}
        aria-label={`Email ${siteConfig.email}`}
        className="w-full block text-left text-inherit no-underline py-4 transition-opacity duration-300 hover:opacity-75 focus-visible:outline-1"
      >
        <DotMatrixEmail text={siteConfig.email} />
      </a>

      {/* Full-width vertical tick-mark ruler */}
      <div
        aria-hidden="true"
        className="w-full h-5 flex items-end justify-between mt-3 mb-14 overflow-hidden"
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
