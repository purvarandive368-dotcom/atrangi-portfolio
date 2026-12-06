import { useEffect, useRef, useState } from 'react';
import { ProjectVideo } from '../data/siteContent';

interface CaseStudyVideoBlockProps {
  videos: ProjectVideo[];
}

export function CaseStudyVideoBlock({ videos }: CaseStudyVideoBlockProps) {
  const frameRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [overlays, setOverlays] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const v of videos) initial[v.id] = true;
    return initial;
  });

  // Reset overlays if the video list changes
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    for (const v of videos) initial[v.id] = true;
    setOverlays(initial);
  }, [videos]);

  // Auto-pause each video when it scrolls out of view, and pause all on unmount/close
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const videoId = entry.target.getAttribute('data-video-id');
          if (!videoId) continue;
          const videoEl = videoRefs.current[videoId];
          if (!entry.isIntersecting && videoEl && !videoEl.paused) {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    for (const v of videos) {
      const frame = frameRefs.current[v.id];
      if (frame) observer.observe(frame);
    }

    return () => {
      observer.disconnect();
      for (const v of videos) {
        const videoEl = videoRefs.current[v.id];
        if (videoEl && !videoEl.paused) {
          videoEl.pause();
        }
      }
    };
  }, [videos]);

  const pauseOtherVideos = (activeId: string) => {
    for (const v of videos) {
      if (v.id === activeId) continue;
      const other = videoRefs.current[v.id];
      if (other && !other.paused) {
        other.pause();
      }
    }
  };

  const handlePlayClick = (id: string) => {
    const videoEl = videoRefs.current[id];
    if (!videoEl) return;
    pauseOtherVideos(id);
    setOverlays((prev) => ({ ...prev, [id]: false }));
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setOverlays((prev) => ({ ...prev, [id]: true }));
      });
    }
  };

  const handleNativePlay = (id: string) => {
    pauseOtherVideos(id);
    setOverlays((prev) => ({ ...prev, [id]: false }));
  };

  if (videos.length === 0) return null;

  const sectionTitle = videos[0].title;
  const isPair = videos.length > 1;

  return (
    <section
      data-case-video
      aria-labelledby="case-video-heading"
      className="mt-16 pt-12 hairline-t flex flex-col items-center"
    >
      {/* Shared Section Heading */}
      <div className="w-full text-left mb-8">
        <span className="t-label text-[var(--fg-muted)] block mb-2.5">
          (MOTION &amp; FILM)
        </span>
        <h2 id="case-video-heading" className="t-h3 m-0">
          {sectionTitle}
        </h2>
      </div>

      {/* Side-by-Side Phone Frames on Desktop & Tablet, Single Column (~90% width) on Mobile */}
      <div
        className={
          isPair
            ? 'w-full max-w-[872px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-start justify-items-center'
            : 'w-full max-w-[420px] mx-auto flex flex-col items-center'
        }
      >
        {videos.map((video) => {
          const showOverlay = overlays[video.id] ?? true;

          return (
            <figure
              key={video.id}
              data-video-item={video.id}
              className="m-0 w-[90%] md:w-full max-w-[400px] flex flex-col items-center"
            >
              {/* 9:16 Vertical Phone Frame (<= 80vh height, <= 400px width, 4px card radius) */}
              <div
                ref={(el) => {
                  frameRefs.current[video.id] = el;
                }}
                data-video-id={video.id}
                className="relative w-full mx-auto rounded-[4px] overflow-hidden border border-[var(--border)] bg-[var(--hover-fill)]"
                style={{
                  maxWidth: 'min(400px, calc(80vh * 9 / 16))',
                  aspectRatio: '9 / 16',
                }}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[video.id] = el;
                  }}
                  controls
                  playsInline
                  preload="metadata"
                  poster={video.poster}
                  aria-label={video.ariaLabel}
                  onPlay={() => handleNativePlay(video.id)}
                  onEnded={() =>
                    setOverlays((prev) => ({ ...prev, [video.id]: true }))
                  }
                  className="w-full h-full object-cover block bg-black"
                >
                  <source src={video.src} type="video/mp4" />
                  {video.ariaLabel}. {video.caption}
                </video>

                {showOverlay && (
                  <button
                    type="button"
                    onClick={() => handlePlayClick(video.id)}
                    aria-label={`Play ${video.ariaLabel}`}
                    className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors duration-200 cursor-pointer border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                  >
                    <span
                      className="btn-primary h-11 px-4 gap-2 pointer-events-none"
                      aria-hidden="true"
                    >
                      <svg
                        width="13"
                        height="13"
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

              {/* Product Label & Caption Below Each Video */}
              <figcaption className="mt-4 w-full text-center px-1">
                <span className="t-label text-[var(--fg)] block mb-1.5">
                  {video.label}
                </span>
                <p className="m-0 t-body-sm text-[var(--fg-muted)] leading-relaxed">
                  {video.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
