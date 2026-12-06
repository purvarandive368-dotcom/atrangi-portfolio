import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { journalPosts, siteConfig } from '../data/siteContent';
import { useNavbar } from '../context/NavbarContext';
import { ScrambleText } from '../components/ScrambleText';
import { NotFoundPage } from './NotFoundPage';

export function JournalPostPage() {
  const { slug } = useParams();
  const postIdx = journalPosts.findIndex((p) => p.slug === slug);
  const post = postIdx >= 0 ? journalPosts[postIdx] : null;
  const nextPost =
    postIdx >= 0 ? journalPosts[(postIdx + 1) % journalPosts.length] : null;

  const { setNavbarState } = useNavbar();
  const [activeSec, setActiveSec] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} — ${siteConfig.brandName}`;
    setActiveSec(post.sections[0]?.id ?? '');
    setNavbarState({ label: 'POST', progress: 0.1, showProgress: true });
  }, [post, setNavbarState]);

  useEffect(() => {
    if (!post) return;
    const onScroll = () => {
      const scrollMax = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0.05, window.scrollY / scrollMax));
      setNavbarState({ label: 'POST', progress, showProgress: true });

      let current = post.sections[0]?.id ?? '';
      for (const sec of post.sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = sec.id;
        }
      }
      setActiveSec(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [post, setNavbarState]);

  if (!post) {
    return <NotFoundPage />;
  }

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // ignore
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main className="page-shell pt-28 sm:pt-32">
      <div className="grid grid-cols-1 lg:grid-cols-[208px_minmax(0,1fr)_280px] gap-10 xl:gap-12 items-start">
        {/* Left Sticky Rail */}
        <aside className="lg:sticky lg:top-24 flex flex-col gap-8">
          <Link
            to="/journal"
            className="sweep-link t-label text-[var(--fg-muted)] hover:text-[var(--fg)] w-fit"
          >
            ← Back
          </Link>

          <dl className="m-0 hairline-t divide-y divide-[var(--border)] t-body-sm">
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-[var(--fg-muted)]">Published</dt>
              <dd className="m-0 tabular-nums">{post.date}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-[var(--fg-muted)]">Topic</dt>
              <dd className="m-0">{post.topic}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-[var(--fg-muted)]">Reading time</dt>
              <dd className="m-0 tabular-nums">{post.readTime}</dd>
            </div>
          </dl>

          {/* Sticky TOC */}
          <nav aria-label="On this page" className="hidden lg:block hairline-t pt-5">
            <span className="t-label text-[var(--fg-muted)] block mb-3">
              On this page
            </span>
            <ul className="m-0 p-0 list-none space-y-2 t-body-sm">
              {post.sections.map((sec) => {
                const active = activeSec === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="no-underline transition-opacity"
                      style={{
                        color: 'var(--fg)',
                        opacity: active ? 1 : 0.42,
                      }}
                    >
                      {sec.heading}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Share */}
          <div className="hairline-t pt-5">
            <span className="t-label text-[var(--fg-muted)] block mb-3">Share</span>
            <div className="flex flex-wrap gap-4 t-label">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="sweep-link bg-transparent border-0 p-0 text-inherit"
              >
                {copiedLink ? 'COPIED' : 'COPY LINK'}
              </button>
            </div>
          </div>
        </aside>

        {/* Center Article Body */}
        <article className="min-w-0">
          <h1 className="t-h1 m-0 mb-6">
            <ScrambleText text={post.title.toUpperCase()} />
          </h1>
          <p className="t-body-lg text-[var(--fg-muted)] m-0 mb-10">
            {post.excerpt}
          </p>

          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full aspect-[3/2] object-cover rounded-[4px] border border-[var(--border)] mb-12 block"
          />

          <div className="space-y-12">
            {post.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-5">
                <h2 className="t-h3 m-0">{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="t-body-md font-normal text-[var(--fg)] opacity-85 m-0 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}

                {sec.quote && (
                  <blockquote className="my-8 pl-6 hairline-l t-body-lg m-0">
                    “{sec.quote}”
                  </blockquote>
                )}

                {sec.table && (
                  <div className="overflow-x-auto pt-2">
                    <table className="w-full border-collapse text-left t-body-sm">
                      <thead>
                        <tr className="hairline-b">
                          {sec.table.headers.map((h) => (
                            <th
                              key={h}
                              className="py-3 pr-4 t-label text-[var(--fg-muted)] font-semibold"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3.5 pr-4 ${
                                  cIdx === 0 ? 'font-semibold' : 'text-[var(--fg-muted)]'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>

        {/* Right Sticky Sidebar */}
        <aside className="lg:sticky lg:top-24 flex flex-col gap-6">
          <div className="p-5 rounded-[4px] border border-[var(--border)] space-y-4">
            <span className="t-label block">{siteConfig.newsletter.label}</span>
            <p className="t-body-sm text-[var(--fg-muted)] m-0">
              {siteConfig.newsletter.copy}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={siteConfig.newsletter.placeholder}
                className="w-full h-10 px-3 rounded-[4px] border border-[var(--border)] bg-transparent text-[var(--fg)] t-body-sm placeholder:text-[var(--fg-muted)] focus:outline-none focus:border-[var(--fg)]"
              />
              <button type="submit" className="btn-primary w-full h-10">
                {subscribed ? 'Subscribed' : siteConfig.newsletter.cta}
              </button>
            </form>
          </div>

          {nextPost && (
            <Link
              to={`/journal/${nextPost.slug}`}
              className="block p-5 rounded-[4px] border border-[var(--border)] text-inherit no-underline hover:bg-[var(--hover-fill)] transition-colors space-y-3"
            >
              <span className="t-label text-[var(--fg-muted)] block">
                Next post
              </span>
              <img
                src={nextPost.coverImage}
                alt={nextPost.title}
                className="w-full aspect-[3/2] object-cover rounded-[4px] border border-[var(--border)] block"
              />
              <p className="t-h5 m-0">{nextPost.title}</p>
              <span className="t-label text-[var(--fg-muted)] block">
                {nextPost.topic} · {nextPost.readTime}
              </span>
            </Link>
          )}
        </aside>
      </div>
    </main>
  );
}
