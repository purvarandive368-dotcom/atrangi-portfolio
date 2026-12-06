import { useState } from 'react';

interface AccordionItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export function AccordionItem({
  question,
  answer,
  defaultOpen = false,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="hairline-b">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
      >
        <span className="t-body-md transition-opacity duration-200 group-hover:opacity-75">
          {question}
        </span>
        <span
          className="relative w-5 h-5 shrink-0 flex items-center justify-center text-[var(--fg)]"
          aria-hidden="true"
        >
          <span className="block w-3.5 h-[1.5px] bg-current" />
          <span
            className="block w-[1.5px] h-3.5 bg-current absolute transition-transform duration-300"
            style={{ transform: open ? 'scaleY(0)' : 'scaleY(1)' }}
          />
        </span>
      </button>
      <div className="acc-grid" data-open={open}>
        <div className="acc-inner">
          <p className="t-body-sm text-[var(--fg-muted)] pb-6 max-w-2xl leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
