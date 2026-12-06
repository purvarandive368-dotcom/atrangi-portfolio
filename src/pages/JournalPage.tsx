import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { JournalTopic, journalPosts, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';

type TopicFilter = 'All' | JournalTopic;
const TOPICS: TopicFilter[] = ['All', 'Process', 'Studio', 'Web', 'Identity'];

export function JournalPage() {
  const { setNavbarState } = useNavbar();
  const [topic, setTopic] = useState<TopicFilter>('All');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    document.title = `Journal — ${siteConfig.brandName}`;
    setNavbarState({ label: 'POSTS', progress: 0, showProgress: false });
  }, [setNavbarState]);

  const counts = useMemo(() => {
    const map: Record<TopicFilter, number> = {
      All: journalPosts.length,
      Process: 0,
      Studio: 0,
      Web: 0,
      Identity: 0,
    };
    for (const p of journalPosts) map[p.topic] += 1;
    return map;
  }, []);

  const filtered = useMemo(
    () => (topic === 'All' ? journalPosts : journalPosts.filter((p) => p.topic === topic)),
    [topic]
  );

  const featured = topic === 'All' ? filtered[0] : null;
  const archiveList = featured ? filtered.slice(1) : filtered;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main className="page-shell pt-32 pb-8">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
        <h1 className="t-h1 m-0">
          <ScrambleText text="JOURNAL" />
        </h1>
        <p className="t-body-md text-[var(--fg-muted)] max-w-md m-0 md:text-right">
          {siteConfig.journalIntro}
        </p>
      </div>

      {/* Topic Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-8 hairline-b">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            data-active={topic === t}
            className="pill-btn"
          >
            <span>{t}</span>
            <span className="opacity-55 tabular-nums">{counts[t]}</span>
          </button>
        ))}
      </div>

      {/* Featured Latest Post Row */}
      {featured && (
        <section className="py-12 hairline-b grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-3">
            <span className="t-body-sm text-[var(--fg-muted)] tabular-nums">
              {featured.date}
            </span>
            <span className="px-2 py-0.5 rounded-[4px] bg-[var(--inv-bg)] text-[var(--inv-fg)] t-label">
              LATEST
            </span>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <Link
              to={`/journal/${featured.slug}`}
              className="text-inherit no-underline hover:opacity-80 transition-opacity"
            >
              <h2 className="t-h2 m-0">{featured.title}</h2>
            </Link>
            <p className="t-body-sm text-[var(--fg-muted)] m-0 leading-relaxed max-w-lg">
              {featured.excerpt}
            </p>
            <div>
              <Link
                to={`/journal/${featured.slug}`}
                className="sweep-link t-label"
              >
                READ THE POST, {featured.readTime.toUpperCase()}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Link
              to={`/journal/${featured.slug}`}
              className="block rounded-[4px] overflow-hidden border border-[var(--border)] group"
            >
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="w-full aspect-[16/10] object-cover block transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          </div>
        </section>
      )}

      {/* Archive Table (4 Columns + Floating Hover Preview) */}
      <section className="pt-8">
        <div className="hidden md:grid grid-cols-12 gap-4 pb-3 t-label text-[var(--fg-muted)] hairline-b">
          <span className="col-span-2">DATE</span>
          <span className="col-span-6">TITLE</span>
          <span className="col-span-2">TOPIC</span>
          <span className="col-span-2 text-right">READ</span>
        </div>

        <div
          className="divide-y divide-[var(--border)]"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {archiveList.map((post) => {
            const isHovered = hoveredSlug === post.slug;
            return (
              <Link
                key={post.slug}
                to={`/journal/${post.slug}`}
                onMouseEnter={() => setHoveredSlug(post.slug)}
                className="relative py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center text-inherit no-underline hover:bg-[var(--hover-fill)] transition-colors px-1 -mx-1 rounded-[4px]"
              >
                <span className="md:col-span-2 t-body-sm text-[var(--fg-muted)] tabular-nums">
                  {post.date}
                </span>
                <span className="md:col-span-6 t-body-md font-semibold">
                  {post.title}
                </span>
                <span className="md:col-span-2 t-body-sm text-[var(--fg-muted)]">
                  {post.topic}
                </span>
                <span className="md:col-span-2 t-body-sm text-[var(--fg-muted)] md:text-right tabular-nums">
                  {post.readTime}
                </span>

                {/* Floating Preview Card on Desktop Hover */}
                {isHovered && (
                  <div className="hidden lg:block pointer-events-none absolute right-[24%] top-1/2 -translate-y-1/2 z-20 w-52 rounded-[4px] overflow-hidden border border-[var(--border)] shadow-2xl bg-[var(--bg)]">
                    <img
                      src={post.coverImage}
                      alt=""
                      className="w-full aspect-[3/2] object-cover block"
                    />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Newsletter Bar ("The letter") */}
      <section className="mt-16 pt-10 hairline-t grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-3 t-label">{siteConfig.newsletter.label}</div>
        <p className="lg:col-span-4 t-body-sm text-[var(--fg-muted)] m-0">
          {siteConfig.newsletter.copy}
        </p>
        <form
          onSubmit={handleSubscribe}
          className="lg:col-span-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (subscribed) setSubscribed(false);
            }}
            placeholder={siteConfig.newsletter.placeholder}
            aria-label={siteConfig.newsletter.placeholder}
            className="flex-1 h-[44px] px-3.5 rounded-[4px] border border-[var(--border)] bg-transparent text-[var(--fg)] t-body-sm placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)]"
          />
          <button type="submit" className="btn-primary shrink-0">
            {subscribed ? 'Subscribed' : siteConfig.newsletter.cta}
          </button>
        </form>
      </section>
    </main>
  );
}
