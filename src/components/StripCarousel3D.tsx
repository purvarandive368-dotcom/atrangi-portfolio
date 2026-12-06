import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Project } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { useTheme } from '../context/ThemeContext';
import {
  computeTrackMetrics,
  hitTestTrackCard,
  shortestDelta,
  TrackMetrics,
  WebGLPinchTrack,
  WebGLTrackState,
  wrapIndex,
} from './WebGLPinchTrack';

interface StripCarousel3DProps {
  projects: Project[];
}

export function StripCarousel3D({ projects }: StripCarousel3DProps) {
  const count = projects.length;
  const navigate = useNavigate();
  const { setNavbarState } = useNavbar();
  const { theme } = useTheme();

  const sectionRef = useRef<HTMLElement | null>(null);
  const tickRefs = useRef<(HTMLElement | null)[]>([]);

  // Continuous frame-rate-independent physics refs (updated in rAF, zero React thrashing)
  const posRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef<number | null>(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const dragVelocityRef = useRef(0);
  const dragMovedRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const introStartRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : 0
  );
  const isDarkRef = useRef(theme === 'dark');
  const metricsRef = useRef<TrackMetrics>(
    computeTrackMetrics(
      typeof window !== 'undefined' ? window.innerWidth : 1440,
      typeof window !== 'undefined' ? window.innerHeight : 900
    )
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [fallbackPos, setFallbackPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const activeProject = projects[activeIdx];
  const useFallback = !webglAvailable || reducedMotion;

  // Keep theme ref in sync without recreating WebGL context
  useEffect(() => {
    isDarkRef.current = theme === 'dark';
  }, [theme]);

  // Watch prefers-reduced-motion & window resize (for fallback mode metrics)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => setReducedMotion(mq.matches);
    const onResize = () => {
      metricsRef.current = computeTrackMetrics(
        window.innerWidth,
        window.innerHeight
      );
    };

    mq.addEventListener('change', onMotionChange);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Sync floating navbar center tile label & progress bar (navbar itself untouched)
  useEffect(() => {
    setNavbarState({
      label: `${activeProject.title.toUpperCase()}, ${activeIdx + 1} OF ${count}`,
      progress: (activeIdx + 1) / count,
      showProgress: true,
    });
  }, [activeIdx, activeProject.title, count, setNavbarState]);

  const handleWebGLUnavailable = useCallback(() => {
    setWebglAvailable(false);
  }, []);

  // Stable reference bundle shared with the WebGL canvas renderer
  const webglState = useMemo<WebGLTrackState>(
    () => ({
      posRef,
      velRef,
      introStartRef,
      metricsRef,
      isDarkRef,
    }),
    []
  );

  // Unified 60fps requestAnimationFrame physics & tick-ruler animation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const updateTicksDOM = (pos: number) => {
      const centerFloat = wrapIndex(pos, count);
      for (let i = 0; i < count; i++) {
        const el = tickRefs.current[i];
        if (!el) continue;
        const d = Math.abs(shortestDelta(centerFloat, i, count));
        const scaleY = Math.max(1, 2.5 - d * 0.95);
        const opacity = Math.max(0.24, 1 - d * 0.44);
        el.style.transform = `scaleY(${scaleY.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (draggingRef.current) {
        // Decay drag velocity cleanly when user pauses pointer mid-drag
        const sinceMove = now - lastPointerTimeRef.current;
        if (sinceMove > 40) {
          dragVelocityRef.current *= Math.pow(0.08, dt);
        }
        velRef.current = dragVelocityRef.current;
      } else if (targetRef.current !== null) {
        if (reducedMotion) {
          if (posRef.current !== targetRef.current) {
            posRef.current = targetRef.current;
            velRef.current = 0;
          }
        } else {
          // Smooth eased spring (~0.82s critically-damped settle)
          const stiffness = 52;
          const damping = 14.5;
          const displacement = targetRef.current - posRef.current;
          const accel = stiffness * displacement - damping * velRef.current;
          velRef.current += accel * dt;
          posRef.current += velRef.current * dt;

          if (
            Math.abs(displacement) < 0.0005 &&
            Math.abs(velRef.current) < 0.0015
          ) {
            posRef.current = targetRef.current;
            velRef.current = 0;
          }
        }
      }

      updateTicksDOM(posRef.current);

      if (useFallback) {
        setFallbackPos((prev) =>
          Math.abs(prev - posRef.current) > 0.0005 ? posRef.current : prev
        );
      }

      const nearest = wrapIndex(Math.round(posRef.current), count);
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));

      rafId = requestAnimationFrame(tick);
    };

    updateTicksDOM(posRef.current);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, reducedMotion, useFallback]);

  const goToIndex = useCallback(
    (idx: number) => {
      const base = Math.round(targetRef.current ?? posRef.current);
      const currentWrapped = wrapIndex(base, count);
      const delta = shortestDelta(currentWrapped, idx, count);
      targetRef.current = base + delta;
    },
    [count]
  );

  // Keyboard Left / Right navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const base = Math.round(targetRef.current ?? posRef.current);
        targetRef.current = base + 1;
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const base = Math.round(targetRef.current ?? posRef.current);
        targetRef.current = base - 1;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Mouse wheel & trackpad horizontal/vertical scroll with debounced snap
  const handleWheel = (e: React.WheelEvent) => {
    const rawDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(rawDelta) < 1) return;

    const currentTarget = targetRef.current ?? posRef.current;
    targetRef.current = currentTarget + rawDelta * 0.0024;

    if (wheelSnapTimerRef.current) {
      window.clearTimeout(wheelSnapTimerRef.current);
    }
    wheelSnapTimerRef.current = window.setTimeout(() => {
      targetRef.current = Math.round(targetRef.current ?? posRef.current);
    }, 150);
  };

  // Pointer drag & touch swipe with momentum/inertia
  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    pointerIdRef.current = e.pointerId;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = posRef.current;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    dragVelocityRef.current = 0;
    velRef.current = 0;
    targetRef.current = null;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const dxTotal = e.clientX - dragStartXRef.current;

    if (Math.abs(dxTotal) > 6 && !dragMovedRef.current) {
      dragMovedRef.current = true;
      if (pointerIdRef.current !== null) {
        try {
          (e.currentTarget as HTMLElement).setPointerCapture(pointerIdRef.current);
        } catch {
          // ignore
        }
      }
    }

    const m = metricsRef.current;
    const sensitivity = m.isDesktop
      ? Math.max(460, m.width * 0.42)
      : m.isTablet
        ? Math.max(360, m.width * 0.56)
        : Math.max(250, m.width * 0.72);

    const nextPos = dragStartPosRef.current - dxTotal / sensitivity;

    const dtMs = Math.max(8, now - lastPointerTimeRef.current);
    const instantVel =
      -((e.clientX - lastPointerXRef.current) / sensitivity) / (dtMs / 1000);
    dragVelocityRef.current = dragVelocityRef.current * 0.52 + instantVel * 0.48;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    posRef.current = nextPos;
    velRef.current = dragVelocityRef.current;
  };

  const finishDrag = (e?: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const wasMoved = dragMovedRef.current;
    draggingRef.current = false;
    setIsDragging(false);

    if (e && pointerIdRef.current !== null) {
      try {
        if ((e.currentTarget as HTMLElement).hasPointerCapture?.(pointerIdRef.current)) {
          (e.currentTarget as HTMLElement).releasePointerCapture(pointerIdRef.current);
        }
      } catch {
        // ignore
      }
    }
    pointerIdRef.current = null;

    // Handle click on WebGL canvas (when pointer didn't drag)
    if (!wasMoved && e && !useFallback && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const hitIdx = hitTestTrackCard(
        e.clientX,
        e.clientY,
        rect,
        posRef.current,
        count,
        metricsRef.current
      );
      if (hitIdx !== -1) {
        const hitRel = Math.abs(
          shortestDelta(wrapIndex(posRef.current, count), hitIdx, count)
        );
        if (hitIdx === activeIdx && hitRel < 0.35) {
          targetRef.current = Math.round(posRef.current);
          navigate(`/work/${projects[hitIdx].slug}`);
          return;
        }
        goToIndex(hitIdx);
        return;
      }
    }

    // Project momentum smoothly and snap to nearest card with eased spring
    const v = Math.max(-5.5, Math.min(5.5, dragVelocityRef.current));
    const projected = posRef.current + (reducedMotion ? 0 : v * 0.26);
    velRef.current = reducedMotion ? 0 : v * 0.62;
    targetRef.current = Math.round(projected);
  };

  const handleFallbackCardClick = (index: number, slug: string) => {
    if (dragMovedRef.current) return;
    if (index === activeIdx) {
      navigate(`/work/${slug}`);
    } else {
      goToIndex(index);
    }
  };

  return (
    <section
      ref={sectionRef}
      data-strip
      aria-label="Featured projects gallery"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      className="relative w-full h-[100dvh] select-none touch-pan-y bg-[var(--bg)]"
      style={{
        overflow: 'clip',
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
    >
      {/* Top Centred Counter Pill just below the Navbar ("PROJECT NAME, 2 OF 6") */}
      <div
        data-strip-pill
        className="fixed left-1/2 -translate-x-1/2 z-30 pointer-events-none"
        style={{ top: '76px' }}
      >
        <div
          className="h-[28px] px-3.5 rounded-[4px] border border-[var(--border)] flex items-center justify-center overflow-hidden max-w-[calc(100vw-32px)]"
          style={{
            backgroundColor: 'var(--surface-translucent)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeProject.slug}
              initial={reducedMotion ? { opacity: 0 } : { y: 9, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { y: -9, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
              className="t-label whitespace-nowrap truncate tabular-nums"
            >
              {activeProject.title.toUpperCase()}, {activeIdx + 1} OF {count}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* WebGL Hourglass / Pinch Track Canvas (or Clean CSS Fade Fallback) */}
      {!useFallback ? (
        <WebGLPinchTrack
          projects={projects}
          state={webglState}
          onWebGLUnavailable={handleWebGLUnavailable}
        />
      ) : (
        <div
          data-strip-fallback
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
        >
          {projects.map((proj, idx) => {
            const centerFloat = wrapIndex(fallbackPos, count);
            const rel = shortestDelta(centerFloat, idx, count);
            const absRel = Math.abs(rel);
            if (absRel > 1.8) return null;

            const isCenter = idx === activeIdx && absRel < 0.35;
            const opacity = Math.max(0, 1 - absRel * 0.72);

            return (
              <div
                key={proj.slug}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-label={isCenter ? `Open ${proj.title}` : `Focus ${proj.title}`}
                onClick={() => handleFallbackCardClick(idx, proj.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFallbackCardClick(idx, proj.slug);
                  }
                }}
                className="absolute pointer-events-auto rounded-[6px] overflow-hidden border border-[var(--border)]"
                style={{
                  width: 'min(46vw, 760px)',
                  maxWidth: '84vw',
                  aspectRatio: '1.35 / 1',
                  transform: `translate3d(${rel * 104}%, -4%, 0)`,
                  opacity,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.35s ease, opacity 0.35s ease',
                  cursor: isDragging ? 'grabbing' : isCenter ? 'pointer' : 'grab',
                }}
              >
                <img
                  src={proj.coverImage}
                  alt={proj.coverAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover block pointer-events-none"
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Accessible Screen-Reader / Keyboard Focus Target for Active Card */}
      <div className="sr-only">
        <Link to={`/work/${activeProject.slug}`}>
          Open {activeProject.title} case study
        </Link>
      </div>

      {/* Bottom Title Block: Vertical Tick Ruler + Project Name + Category/Year + VIEW PROJECT */}
      <div
        data-strip-bot
        className="absolute left-0 right-0 bottom-[22px] z-30 flex flex-col items-center text-center px-5 md:px-10 pointer-events-none"
      >
        {/* Tiny Vertical Tick Marks Ruler */}
        <div
          data-strip-rail
          role="tablist"
          aria-label="Project selector"
          className="flex items-center justify-center h-[26px] mb-2 pointer-events-auto"
        >
          {projects.map((proj, idx) => {
            const isSelected = idx === activeIdx;

            return (
              <button
                key={proj.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Select ${proj.title} (${idx + 1} of ${count})`}
                onClick={() => goToIndex(idx)}
                className="w-[10px] sm:w-[9px] h-full flex items-center justify-center cursor-pointer bg-transparent border-0 p-0"
              >
                <i
                  ref={(el) => {
                    tickRefs.current[idx] = el;
                  }}
                  className="block w-[1.5px] h-[8px] rounded-full will-change-transform"
                  style={{
                    backgroundColor: 'var(--fg)',
                    opacity: isSelected ? 1 : 0.3,
                    transform: `scaleY(${isSelected ? 2.5 : 1})`,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Animated Project Title + Category/Year + View Project CTA (~300ms transition) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={reducedMotion ? { opacity: 0 } : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -14, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="flex flex-col items-center max-w-full"
          >
            <h1
              data-strip-name
              className="m-0 font-bold uppercase tracking-[-0.05em] leading-[1.02] text-[22px] sm:text-[30px] md:text-[38px] whitespace-nowrap max-w-full truncate"
            >
              {activeProject.title}
            </h1>

            <div
              data-strip-side
              className="mt-1.5 flex flex-wrap items-center justify-center gap-x-[20px] gap-y-1 text-[11px] sm:text-[12px] font-medium uppercase tracking-[-0.01em] pointer-events-auto"
            >
              <span style={{ color: 'var(--fg-muted)' }}>
                {activeProject.year
                  ? `${activeProject.category} · ${activeProject.year}`
                  : activeProject.category}
              </span>
              <Link
                to={`/work/${activeProject.slug}`}
                className="sweep-link font-semibold uppercase tracking-[-0.01em]"
              >
                VIEW PROJECT
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
