import { useEffect, useRef, useState } from 'react';
import { ProjectVideo } from '../data/siteContent';

interface CaseStudyVideoBlockProps {
  video: ProjectVideo;
}

export function CaseStudyVideoBlock({ video }: CaseStudyVideoBlockProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [overlayVisible, setOverlayVisible] = useState(true);

  // Auto-pause when video scrolls out of view or component unmounts
  useEffect(() => {
    const container = containerRef.current;
    const videoEl = videoRef.current;
    if (!container || !videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !videoEl.paused) {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      if (!videoEl.paused) {
        videoEl.pause();
      }
    };
  }, []);

  const handlePlayClick = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    setOverlayVisible(false);
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setOverlayVisible(true);
      });
    }
  };

  return (
    <section
      data-case-video
      aria-labelledby="case-video-heading"
      className="mt-16 pt-12 hairline-t flex flex-col items-center"
    >
      {/* Heading Block */}
      <div className="w-full text-left mb-8">
        <span className="t-label text-[var(--fg-muted)] block mb-2.5">
          {video.eyebrow}
        </span>
        <h2 id="case-video-heading" className="t-h3 m-0">
          {video.title}
        </h2>
      </div>

      {/* Centred 9:16 Vertical Phone Frame (<= 80vh height, <= 420px desktop, ~90% mobile) */}
      <div
        ref={containerRef}
        className="relative mx-auto rounded-[4px] overflow-hidden border border-[var(--border)] bg-[var(--hover-fill)]"
        style={{
          width: 'min(90%, 420px, calc(80vh * 9 / 16))',
          aspectRatio: '9 / 16',
        }}
      >
        <video
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          poster={video.poster}
          aria-label={video.ariaLabel}
          onPlay={() => setOverlayVisible(false)}
          onEnded={() => setOverlayVisible(true)}
          className="w-full h-full object-cover block bg-black"
        >
          <source src={video.src} type="video/mp4" />
          {video.ariaLabel}. {video.caption}
        </video>

        {/* Custom Play Button Overlay on Poster */}
        {overlayVisible && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={`Play ${video.ariaLabel}`}
            className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors duration-200 cursor-pointer border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
          >
            <span
              className="btn-primary h-12 px-5 gap-2.5 pointer-events-none"
              aria-hidden="true"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="shrink-0"
              >
                <path d="M4 2.5L13.5 8L4 13.5V2.5Z" />
              </svg>
              <span>Play film</span>
            </span>
          </button>
        )}
      </div>

      {/* Short Caption Below Video */}
      <p className="mt-5 mb-0 max-w-[460px] text-center t-body-sm text-[var(--fg-muted)] leading-relaxed">
        {video.caption}
      </p>
    </section>
  );
}
