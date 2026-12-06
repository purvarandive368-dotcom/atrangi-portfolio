import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Project } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';

interface StripCarousel3DProps {
  projects: Project[];
}

function wrapIndex(i: number, len: number) {
  return ((i % len) + len) % len;
}

function shortestDelta(from: number, to: number, len: number) {
  let d = (to - from) % len;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function StripCarousel3D({ projects }: StripCarousel3DProps) {
  const count = projects.length;
  const navigate = useNavigate();
  const { setNavbarState } = useNavbar();

  // Continuous physics state (frame-rate independent)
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
  const wheelSnapTimerRef = useRef<number | null>(null);
  const introStartRef = useRef<number | null>(null);

  const [renderPos, setRenderPos] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [centerHovered, setCenterHovered] = useState(false);
  const [introElapsed, setIntroElapsed] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const activeProject = projects[activeIdx];
  const isDesktop = viewportWidth >= 1024;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;

  // Responsive viewport & prefers-reduced-motion listeners
  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => setReducedMotion(mq.matches);

    window.addEventListener('resize', onResize, { passive: true });
    mq.addEventListener('change', onMotionChange);
    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Sync floating navbar center tile label + progress bar
  useEffect(() => {
    setNavbarState({
      label: `${activeProject.title.toUpperCase()}, ${activeIdx + 1} OF ${count}`,
      progress: (activeIdx + 1) / count,
      showProgress: true,
    });
  }, [activeIdx, activeProject.title, count, setNavbarState]);

  // 60fps+ requestAnimationFrame spring / inertia & intro animation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    if (introStartRef.current === null) {
      introStartRef.current = reducedMotion ? performance.now() - 2000 : performance.now();
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Update first-load staggered intro progress (0 .. 1200ms)
      const elapsedIntro = now - (introStartRef.current ?? now);
      if (elapsedIntro <= 1250) {
        setIntroElapsed(reducedMotion ? 2000 : elapsedIntro);
      }

      if (!draggingRef.current && targetRef.current !== null) {
        if (reducedMotion) {
          if (posRef.current !== targetRef.current) {
            posRef.current = targetRef.current;
            velRef.current = 0;
            setRenderPos(posRef.current);
          }
        } else {
          // Critically-damped spring (~0.72s smooth ease-out settle, zero jitter)
          const stiffness = 62;
          const damping = 15.8;
          const displacement = targetRef.current - posRef.current;
          const accel = stiffness * displacement - damping * velRef.current;
          velRef.current += accel * dt;
          posRef.current += velRef.current * dt;

          if (
            Math.abs(displacement) < 0.0006 &&
            Math.abs(velRef.current) < 0.002
          ) {
            posRef.current = targetRef.current;
            velRef.current = 0;
          }
          setRenderPos(posRef.current);
        }
      }

      const nearest = wrapIndex(Math.round(posRef.current), count);
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, reducedMotion]);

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
    targetRef.current = currentTarget + rawDelta * 0.0026;

    if (wheelSnapTimerRef.current) {
      window.clearTimeout(wheelSnapTimerRef.current);
    }
    wheelSnapTimerRef.current = window.setTimeout(() => {
      targetRef.current = Math.round(targetRef.current ?? posRef.current);
    }, 150);
  };

  // Pointer drag & touch swipe with momentum/inertia
  const pointerIdRef = useRef<number | null>(null);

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
    setCenterHovered(false);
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

    const sensitivity = isDesktop ? 560 : isTablet ? 400 : 280;
    const nextPos = dragStartPosRef.current - dxTotal / sensitivity;

    const dtMs = Math.max(8, now - lastPointerTimeRef.current);
    const instantVel =
      -((e.clientX - lastPointerXRef.current) / sensitivity) / (dtMs / 1000);
    dragVelocityRef.current = dragVelocityRef.current * 0.55 + instantVel * 0.45;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    posRef.current = nextPos;
    setRenderPos(nextPos);
  };

  const finishDrag = (e?: React.PointerEvent) => {
    if (!draggingRef.current) return;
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

    // Project momentum smoothly (clamped to +/- 2 cards max for natural control)
    const v = Math.max(-6, Math.min(6, dragVelocityRef.current));
    const projected = posRef.current + (reducedMotion ? 0 : v * 0.24);
    velRef.current = reducedMotion ? 0 : v * 0.65;
    targetRef.current = Math.round(projected);
  };

  const handleCardClick = (index: number, slug: string) => {
    if (dragMovedRef.current) return;
    if (index === activeIdx) {
      navigate(`/work/${slug}`);
    } else {
      goToIndex(index);
    }
  };

  // Continuous circular distance for smooth tick wave cascade
  const tickDist = (idx: number) => {
    const centerFloat = wrapIndex(renderPos, count);
    return Math.abs(shortestDelta(centerFloat, idx, count));
  };

  // Desktop 60-65% viewport width; Tablet/Mobile single prominent card with edge slivers
  const cardWidthStyle = isDesktop
    ? 'min(62vw, 56vh * 1.592, 920px)'
    : isTablet
      ? 'min(74vw, 52vh * 1.592, 640px)'
      : 'min(82vw, 44vh * 1.592, 360px)';

  return (
    <section
      data-strip
      aria-label="Featured projects 3D gallery"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      className="relative w-full h-[100dvh] select-none touch-pan-y"
      style={{
        overflow: 'clip',
        cursor: isDragging ? 'grabbing' : 'grab',
        containerType: 'size',
      }}
    >
      {/* Top Centred Counter Pill just below the Navbar ("PROJECT NAME, 2 OF 6") */}
      <div
        className="fixed left-1/2 -translate-x-1/2 z-30 pointer-events-none"
        style={{ top: '78px' }}
      >
        <div
          className="h-[30px] px-3.5 rounded-[4px] border border-[var(--border)] flex items-center justify-center overflow-hidden max-w-[calc(100vw-32px)]"
          style={{
            backgroundColor: 'var(--surface-translucent)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeProject.slug}
              initial={reducedMotion ? { opacity: 0 } : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { y: -10, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
              className="t-label whitespace-nowrap truncate tabular-nums"
            >
              {activeProject.title.toUpperCase()}, {activeIdx + 1} OF {count}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* 3D Cylindrical Perspective Stage */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          perspective: isDesktop ? '1600px' : '1200px',
          perspectiveOrigin: '50% 48%',
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {projects.map((proj, idx) => {
            const centerFloat = wrapIndex(renderPos, count);
            const rel = shortestDelta(centerFloat, idx, count);
            const absRel = Math.abs(rel);

            // Hide far-back cards cleanly before they wrap behind the cylinder
            if (absRel > 2.45) return null;

            const isCenter = idx === activeIdx && absRel < 0.35;

            // First-load staggered fly-in from sides
            const staggerDelayMs = Math.min(280, Math.round(absRel * 110));
            const rawIntroT = reducedMotion
              ? 1
              : Math.max(0, Math.min(1, (introElapsed - staggerDelayMs) / 760));
            const introT = easeOutCubic(rawIntroT);
            const introOffsetX =
              (1 - introT) * (rel === 0 ? 0 : Math.sign(rel) * 65);
            const introOffsetY = (1 - introT) * (rel === 0 ? 28 : 12);
            const introScale = 0.94 + introT * 0.06;

            // Continuous cylindrical geometry
            let xPercent = 0;
            let zPx = 0;
            let rotateY = 0;
            let scale = 1;
            let blurPx = 0;
            let opacity = 1;

            if (reducedMotion) {
              xPercent = rel * 106;
              opacity = Math.max(0, 1 - absRel * 0.85);
            } else if (isDesktop) {
              const theta = rel * 0.43; // wide cylinder curvature
              xPercent = Math.sin(theta) * 238 + introOffsetX;
              zPx = -(1 - Math.cos(theta)) * 960 - absRel * 70;
              rotateY = -rel * 27;
              scale = Math.max(0.72, 1 - Math.pow(absRel, 1.15) * 0.145);
              blurPx = Math.min(4.2, Math.max(0, (absRel - 0.14) * 2.1));
              opacity =
                absRel > 2.05
                  ? Math.max(0, (2.45 - absRel) / 0.4) * 0.3
                  : Math.max(0.28, 1 - Math.pow(absRel, 1.18) * 0.34);
            } else {
              // Tablet & mobile: reduced curvature, large centre card + side slivers
              xPercent = rel * 104 + introOffsetX;
              zPx = -Math.pow(absRel, 1.35) * 125;
              rotateY = -rel * 13;
              scale = Math.max(0.84, 1 - absRel * 0.11);
              blurPx = Math.min(2.2, Math.max(0, (absRel - 0.18) * 1.4));
              opacity =
                absRel > 1.7
                  ? Math.max(0, (2.2 - absRel) / 0.5) * 0.35
                  : Math.max(0.32, 1 - absRel * 0.42);
            }

            // Centre card subtle hover lift & scale only
            const hoverLiftY =
              isCenter && centerHovered && !isDragging && !reducedMotion ? -7 : 0;
            const hoverScale =
              isCenter && centerHovered && !isDragging && !reducedMotion
                ? 1.018
                : 1;

            const finalScale = scale * introScale * hoverScale;
            const finalOpacity = opacity * introT;

            return (
              <div
                key={proj.slug}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-label={isCenter ? `Open ${proj.title}` : `Focus ${proj.title}`}
                onClick={() => handleCardClick(idx, proj.slug)}
                onMouseEnter={() => {
                  if (isCenter) setCenterHovered(true);
                }}
                onMouseLeave={() => {
                  if (isCenter) setCenterHovered(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(idx, proj.slug);
                  }
                }}
                className="absolute pointer-events-auto will-change-transform rounded-[4px] overflow-hidden shadow-2xl"
                style={{
                  width: cardWidthStyle,
                  aspectRatio: '1.592 / 1',
                  transform: `translate3d(${xPercent}%, calc(-3% + ${introOffsetY + hoverLiftY}px), ${zPx}px) rotateY(${rotateY}deg) scale(${finalScale})`,
                  opacity: finalOpacity,
                  filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                  zIndex: Math.round(50 - absRel * 12),
                  cursor: isDragging
                    ? 'grabbing'
                    : isCenter
                      ? 'pointer'
                      : 'grab',
                  border: '1px solid var(--border)',
                  transition: isDragging
                    ? 'none'
                    : 'filter 0.18s linear',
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
      </div>

      {/* Subtle Radial Vignette Overlay (respects light & dark themes via --st-shade) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'radial-gradient(125% 92% at 50% 46%, transparent 56%, var(--st-shade) 100%)',
          opacity: 0.55,
        }}
      />

      {/* Bottom Progress Ticks + Active Project Caption Stack */}
      <div
        data-strip-bot
        className="absolute left-0 right-0 bottom-[24px] z-30 flex flex-col items-center text-center px-5 md:px-10 pointer-events-none"
      >
        {/* Interactive Progress Ticks Ruler */}
        <div
          data-strip-rail
          role="tablist"
          aria-label="Project selector"
          className="flex items-center justify-center h-[28px] mb-2.5 pointer-events-auto"
        >
          {projects.map((proj, idx) => {
            const d = tickDist(idx);
            const scaleY = Math.max(1, 2.5 - d * 0.95);
            const opacity = Math.max(0.24, 1 - d * 0.42);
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
                  className="block w-[1.5px] h-[8px] rounded-full transition-colors duration-200"
                  style={{
                    backgroundColor: isSelected ? 'var(--fg)' : 'var(--fg)',
                    transform: `scaleY(${scaleY.toFixed(2)})`,
                    opacity: Number(opacity.toFixed(2)),
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Per-Letter Staggered Active Project Title */}
        <div
          data-strip-name
          className="overflow-hidden h-[42px] sm:h-[44px] md:h-[48px] flex items-center justify-center max-w-full"
        >
          <AnimatePresence mode="wait">
            <motion.h1
              key={activeProject.slug}
              initial="initial"
              animate="animate"
              exit="exit"
              className="m-0 font-bold uppercase tracking-[-0.05em] leading-[1] text-[22px] sm:text-[30px] md:text-[38px] flex whitespace-nowrap"
            >
              {activeProject.title.split('').map((char, i) => (
                <motion.span
                  key={`${activeProject.slug}-${i}`}
                  variants={{
                    initial: reducedMotion ? { opacity: 0 } : { y: '105%', opacity: 0 },
                    animate: {
                      y: '0%',
                      opacity: 1,
                      transition: {
                        duration: reducedMotion ? 0.2 : 0.34,
                        delay: reducedMotion ? 0 : i * 0.015,
                        ease: [0.7, 0, 0.2, 1],
                      },
                    },
                    exit: {
                      y: reducedMotion ? '0%' : '-105%',
                      opacity: 0,
                      transition: {
                        duration: reducedMotion ? 0.15 : 0.2,
                        delay: reducedMotion ? 0 : i * 0.008,
                        ease: [0.7, 0, 0.2, 1],
                      },
                    },
                  }}
                  className="inline-block will-change-transform"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Meta & View Project CTA */}
        <div
          data-strip-side
          className="mt-1.5 flex flex-wrap items-center justify-center gap-x-[22px] gap-y-1.5 t-body-sm pointer-events-auto"
        >
          <span className="opacity-55">
            {activeProject.year
              ? `${activeProject.category} · ${activeProject.year}`
              : activeProject.category}
          </span>
          <Link to={`/work/${activeProject.slug}`} className="sweep-link font-medium">
            View project
          </Link>
        </div>
      </div>
    </section>
  );
}
