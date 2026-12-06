import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Project } from '../data/siteContent';

interface StoryDrawerProps {
  project: Project;
  open: boolean;
  onClose: () => void;
}

export function StoryDrawer({ project, open, onClose }: StoryDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const rows = [
    { label: 'Brief', body: project.story.brief },
    { label: 'Approach', body: project.story.approach },
    { label: 'What was made', body: project.story.whatWasMade },
    { label: 'Outcome', body: project.story.outcome },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/65"
            style={{ backdropFilter: 'blur(8px)' }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} full story`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.48, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-x-0 bottom-0 z-[65] max-h-[86dvh] overflow-y-auto bg-[var(--bg)] text-[var(--fg)] hairline-t rounded-t-[8px]"
          >
            <div className="page-shell py-8 sm:py-10">
              <div className="flex items-start justify-between gap-6 pb-8 hairline-b">
                <div>
                  <span className="t-label text-[var(--fg-muted)] block mb-2">
                    (THE STORY)
                  </span>
                  <h2 className="t-h2 m-0">{project.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="pill-btn h-9 px-4"
                >
                  Close
                </button>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                  >
                    <div className="md:col-span-4 t-label text-[var(--fg-muted)]">
                      {row.label}
                    </div>
                    <p className="md:col-span-8 t-body-md m-0 leading-relaxed">
                      {row.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
