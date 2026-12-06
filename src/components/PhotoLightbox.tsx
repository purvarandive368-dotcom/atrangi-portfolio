import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectGalleryItem } from '../data/siteContent';

interface PhotoLightboxProps {
  items: ProjectGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PhotoLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-black/94 text-white p-4 sm:p-6"
          style={{ backdropFilter: 'blur(14px)' }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <span className="t-label tabular-nums text-white/75">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="w-10 h-10 rounded-[4px] border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>

          {/* Center Media + Prev/Next */}
          <div className="relative flex-1 flex flex-col items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous photo"
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-[4px] border border-white/20 bg-black/60 flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M10 3L5 8l5 5" />
              </svg>
            </button>

            <div className="w-full max-w-[84vw] max-h-[70vh] overflow-y-auto flex justify-center items-start">
              <motion.img
                key={items[activeIndex].id}
                src={items[activeIndex].src}
                alt={items[activeIndex].alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className={
                  items[activeIndex].aspect === 'auto'
                    ? 'w-full max-w-[960px] h-auto rounded-[4px] border border-white/15 block'
                    : 'max-h-[68vh] max-w-[82vw] object-contain rounded-[4px] border border-white/15'
                }
              />
            </div>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next photo"
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-[4px] border border-white/20 bg-black/60 flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 3l5 5-5 5" />
              </svg>
            </button>

            <p className="mt-4 t-body-sm text-white/70 text-center max-w-xl px-6">
              {items[activeIndex].caption}
            </p>
          </div>

          {/* Bottom Scrollable Thumbnail Strip (#F2C230 Active Ring) */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className="shrink-0 w-16 h-11 rounded-[4px] overflow-hidden cursor-pointer transition-opacity p-0 bg-transparent"
                  style={{
                    border: active
                      ? '2px solid var(--accent)'
                      : '1px solid rgba(255,255,255,0.2)',
                    opacity: active ? 1 : 0.55,
                  }}
                >
                  <img
                    src={item.src}
                    alt=""
                    className="w-full h-full object-cover block"
                  />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
