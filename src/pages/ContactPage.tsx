import React, { useEffect, useState } from 'react';
import { contactContent, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { useLiveClock } from '../hooks/useLiveClock';
import { ScrambleText } from '../components/ScrambleText';
import { AccordionItem } from '../components/Accordion';

export function ContactPage() {
  const { setNavbarState } = useNavbar();
  const clock = useLiveClock();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [workType, setWorkType] = useState(contactContent.workTypes[0]);
  const [budget, setBudget] = useState(contactContent.budgets[1]);
  const [timing, setTiming] = useState(contactContent.timings[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = `Contact — ${siteConfig.brandName}`;
    setNavbarState({ label: 'WRITE TO ME', progress: 0, showProgress: false });
  }, [setNavbarState]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const studioInfoBlock = (
    <div className="divide-y divide-[var(--border)]">
      {/* Live Indian Standard Time */}
      <div className="py-7 first:pt-0">
        <span className="t-label text-[var(--fg-muted)] block mb-2">
          LOCAL TIME
        </span>
        <div className="font-bold text-[48px] sm:text-[52px] leading-none tracking-[-0.05em] tabular-nums">
          {clock.timeString}
        </div>
        <p className="t-body-sm text-[var(--fg-muted)] mt-3 mb-0 max-w-xs">
          {siteConfig.officeHours.contactNote}
        </p>
      </div>

      {/* Direct Email (mailto) */}
      <div className="py-7">
        <span className="t-label text-[var(--fg-muted)] block mb-2">
          EMAIL DIRECTLY
        </span>
        <a
          href={`mailto:${siteConfig.email}`}
          className="block text-left font-bold text-[22px] sm:text-[24px] tracking-[-0.04em] text-[var(--fg)] no-underline hover:opacity-75 transition-opacity break-all"
        >
          {siteConfig.email}
        </a>
      </div>
    </div>
  );

  return (
    <main className="page-shell pt-28 sm:pt-32">
      {/* Top Header */}
      <div className="pb-8 lg:pb-12 hairline-b">
        <span className="t-label block mb-4">(CONTACT)</span>
        <h1 className="t-h1 m-0">
          <ScrambleText text={contactContent.heading.toUpperCase()} />
        </h1>
        <p className="t-body-md text-[var(--fg-muted)] mt-4 mb-0 max-w-xl">
          {contactContent.intro}
        </p>
      </div>

      {/* Mobile: Direct info appears before form */}
      <div className="lg:hidden py-2 hairline-b">{studioInfoBlock}</div>

      {/* Desktop Grid (Labels + Brief Form | Direct Contact) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-0 lg:gap-12 items-start">
        <form onSubmit={handleSubmit} className="divide-y divide-[var(--border)]">
          {/* Row: Name */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <label htmlFor="brief-name" className="md:col-span-4 flex flex-col">
              <span className="t-label">NAME</span>
              <span className="t-label text-[var(--fg-muted)]">WHO IS WRITING</span>
            </label>
            <div className="md:col-span-8">
              <input
                id="brief-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full py-2 bg-transparent border-0 border-b border-[var(--border)] text-[var(--fg)] t-body-md placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)]"
              />
            </div>
          </div>

          {/* Row: Email */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <label htmlFor="brief-email" className="md:col-span-4 flex flex-col">
              <span className="t-label">EMAIL</span>
              <span className="t-label text-[var(--fg-muted)]">FOR THE REPLY</span>
            </label>
            <div className="md:col-span-8">
              <input
                id="brief-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full py-2 bg-transparent border-0 border-b border-[var(--border)] text-[var(--fg)] t-body-md placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)]"
              />
            </div>
          </div>

          {/* Row: Company */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <label htmlFor="brief-company" className="md:col-span-4 flex flex-col">
              <span className="t-label">COMPANY</span>
              <span className="t-label text-[var(--fg-muted)]">OPTIONAL</span>
            </label>
            <div className="md:col-span-8">
              <input
                id="brief-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Studio or organization"
                className="w-full py-2 bg-transparent border-0 border-b border-[var(--border)] text-[var(--fg)] t-body-md placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)]"
              />
            </div>
          </div>

          {/* Row: Kind of Work */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <div className="md:col-span-4 flex flex-col">
              <span className="t-label">KIND OF WORK</span>
              <span className="t-label text-[var(--fg-muted)]">PICK ONE</span>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Kind of work">
              {contactContent.workTypes.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={workType === opt}
                  data-active={workType === opt}
                  onClick={() => setWorkType(opt)}
                  className="pill-btn"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Row: Budget */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <div className="md:col-span-4 flex flex-col">
              <span className="t-label">BUDGET</span>
              <span className="t-label text-[var(--fg-muted)]">A RANGE IS FINE</span>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Budget">
              {contactContent.budgets.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={budget === opt}
                  data-active={budget === opt}
                  onClick={() => setBudget(opt)}
                  className="pill-btn"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Row: Timing */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <div className="md:col-span-4 flex flex-col">
              <span className="t-label">TIMING</span>
              <span className="t-label text-[var(--fg-muted)]">START</span>
            </div>
            <div className="md:col-span-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Timing">
              {contactContent.timings.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={timing === opt}
                  data-active={timing === opt}
                  onClick={() => setTiming(opt)}
                  className="pill-btn"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Row: Message */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
            <label htmlFor="brief-message" className="md:col-span-4 flex flex-col">
              <span className="t-label">MESSAGE</span>
              <span className="t-label text-[var(--fg-muted)]">A FEW LINES</span>
            </label>
            <div className="md:col-span-8">
              <textarea
                id="brief-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about the project, scope, and links..."
                className="w-full py-2 bg-transparent border-0 border-b border-[var(--border)] text-[var(--fg)] t-body-md placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)] resize-y"
              />
            </div>
          </div>

          {/* Row: Submit */}
          <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center">
            <div className="md:col-span-4 flex flex-col">
              <span className="t-label">SEND</span>
              <span className="t-label text-[var(--fg-muted)]">TWO WORKING DAYS</span>
            </div>
            <div className="md:col-span-8 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary">
                {submitted ? 'Brief received' : 'Send the brief'}
              </button>
              <span className="t-body-sm text-[var(--fg-muted)]">
                {submitted
                  ? `Thank you, ${name}. Expect a reply within two working days.`
                  : contactContent.submitNote}
              </span>
            </div>
          </div>
        </form>

        {/* Desktop Right Direct Contact Column */}
        <aside className="hidden lg:block lg:pl-10 lg:hairline-l pt-6">
          {studioInfoBlock}
        </aside>
      </div>

      {/* Bottom (QUESTIONS) Section */}
      <section className="mt-24 pt-12 hairline-t">
        <span className="t-label text-[var(--fg-muted)] block mb-6">(QUESTIONS)</span>
        <h2 className="t-h2 m-0 mb-10 max-w-4xl">
          <span>{contactContent.faqHeadlinePrimary} </span>
          <span className="text-[var(--fg-muted)]">
            {contactContent.faqHeadlineMuted}
          </span>
        </h2>

        <div className="hairline-t">
          {contactContent.faqs.map((faq) => (
            <AccordionItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
