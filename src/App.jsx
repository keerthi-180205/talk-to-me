import React, { useState, useEffect } from 'react';
import {
  ROLES,
  PROFILE,
  PROJECTS,
  STACK,
  APPROACH,
  JOURNEY,
  TOOLKIT,
} from './data/portfolioData';
import { AskTerminal } from './components/AskTerminal';
import { CaseStudyModal } from './components/CaseStudyModal';

function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState('typing');
  const [countProgress, setCountProgress] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeModalId, setActiveModalId] = useState(null);
  const [copied, setCopied] = useState(false);
  const [leetcode, setLeetcode] = useState({ totalSolved: 140, mediumSolved: 76 });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  useEffect(() => {
    const word = ROLES[roleIdx];

    if (phase === 'typing') {
      if (charCount >= word.length) {
        const t = setTimeout(() => setPhase('deleting'), 1700);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setCharCount((c) => c + 1), 65);
      return () => clearTimeout(t);
    }

    if (phase === 'deleting') {
      if (charCount <= 0) {
        const t = setTimeout(() => {
          setRoleIdx((r) => (r + 1) % ROLES.length);
          setPhase('typing');
        }, 220);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setCharCount((c) => c - 1), 38);
      return () => clearTimeout(t);
    }

    return undefined;
  }, [roleIdx, charCount, phase]);

  useEffect(() => {
    const counter = setInterval(() => {
      setCountProgress((prev) => {
        const next = Math.min(1, prev + 0.04);
        if (next >= 1) clearInterval(counter);
        return next;
      });
    }, 40);
    return () => clearInterval(counter);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(max > 0 ? doc.scrollTop / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/leetcode')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.totalSolved === 'number' && data.totalSolved > 0) {
          setLeetcode({
            totalSolved: data.totalSolved,
            mediumSolved: data.mediumSolved ?? 76,
          });
        }
      })
      .catch(() => {
        // Keep fallback stats cleanly
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const eased = 1 - Math.pow(1 - countProgress, 3);
  const typedText = ROLES[roleIdx].slice(0, charCount);

  const stats = [
    {
      value: `${Math.round(20 * eased)}/20`,
      label: 'correct lesson first, LectureLens',
    },
    {
      value: `${(0.92 * eased).toFixed(2)} R²`,
      label: 'price model, Gurgaon Hub',
    },
    {
      value: `${Math.round(90 * eased)}%+`,
      label: 'PCB variant accuracy, internship',
    },
    {
      value: String(Math.round(leetcode.totalSolved * eased)),
      label: `LeetCode problems, ${leetcode.mediumSolved} medium`,
    },
  ];

  const modalProject = PROJECTS.find((p) => p.id === activeModalId) || null;
  const marqueeItems = [...STACK, ...STACK];

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // ignore clipboard permissions
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen overflow-x-clip" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
      {/* Top Reading Progress Rule */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] z-20 transition-[width] duration-75"
        style={{
          width: `${(scrollProgress * 100).toFixed(1)}%`,
          background: 'var(--accent)',
        }}
      />

      {/* Sticky Editorial Masthead (full-bleed hairline) */}
      <header
        className="sticky top-0 z-10 w-full"
        style={{ background: 'var(--bg)', borderBottom: '1px solid var(--line)' }}
      >
        <nav className="max-w-[1360px] mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-y-3 gap-x-6">
          <a
            href="#top"
            className="font-serif-display font-semibold text-[25px] md:text-[27px] tracking-[-0.02em]"
            style={{ color: 'var(--ink)' }}
          >
            {PROFILE.name}
            <span style={{ color: 'var(--accent)' }}>.</span>
          </a>

          <div className="order-3 w-full pt-3 border-t border-[var(--line)] sm:border-t-0 flex items-center justify-between sm:justify-start gap-5 md:gap-8 text-[15px] sm:order-none sm:w-auto sm:pt-0 sm:ml-auto sm:mr-2">
            <a className="ul" href="#work" style={{ color: 'var(--ink)' }}>
              Work
            </a>
            <a className="ul" href="#approach" style={{ color: 'var(--ink)' }}>
              Approach
            </a>
            <a className="ul" href="#ask" style={{ color: 'var(--ink)' }}>
              Ask my AI
            </a>
            <a className="ul" href="#journey" style={{ color: 'var(--ink)' }}>
              Journey
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Switch light or dark theme"
              className="w-10 h-10 rounded-full text-[15px] cursor-pointer flex items-center justify-center transition-colors"
              style={{
                border: '1px solid var(--line)',
                background: 'var(--panel)',
                color: 'var(--ink)',
              }}
            >
              {dark ? '☀' : '☾'}
            </button>
            <a
              href={PROFILE.resumeUrl}
              download="Keerthi_N_Resume.pdf"
              className="inline-flex items-center rounded-full font-semibold px-5 text-[14.5px] transition-opacity hover:opacity-90"
              style={{
                background: 'var(--navy)',
                color: '#F7F2E9',
                minHeight: '42px',
              }}
            >
              Resume ↓
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Editorial Spread */}
      <section
        id="top"
        className="max-w-[1360px] mx-auto px-6 md:px-10 pt-12 md:pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
      >
        <div className="reveal lg:col-span-7 flex flex-col gap-6 min-w-0">
          <div
            className="font-mono-code text-[12.5px] sm:text-[13px] tracking-[2px] font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            {PROFILE.eyebrow}
          </div>

          <h1 className="m-0 font-serif-display font-semibold text-[42px] sm:text-[56px] lg:text-[72px] leading-[1.02] tracking-[-0.03em]">
            {PROFILE.headlinePrefix}
            <em className="italic font-medium" style={{ color: 'var(--accent)' }}>
              {PROFILE.headlineEmphasis}
            </em>
            {PROFILE.headlineSuffix}
          </h1>

          <p
            className="m-0 font-mono-code text-[15px] sm:text-[16.5px] min-h-[26px]"
            style={{ color: 'var(--muted)' }}
          >
            currently building →{' '}
            <span className="font-semibold" style={{ color: 'var(--ink)' }}>
              {typedText}
            </span>
            <span className="caret" style={{ color: 'var(--accent)' }}>
              ▍
            </span>
          </p>

          <p
            className="m-0 text-[18px] md:text-[19.5px] leading-[1.65] max-w-[640px]"
            style={{ color: 'var(--muted)' }}
          >
            {PROFILE.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#work"
              className="inline-flex items-center px-7 rounded-full font-semibold text-[15.5px]"
              style={{
                background: 'var(--navy)',
                color: '#F7F2E9',
                minHeight: '52px',
              }}
            >
              See my work
            </a>
            <a
              href="#ask"
              className="inline-flex items-center px-7 rounded-full font-semibold text-[15.5px]"
              style={{
                border: '1.5px solid var(--ink)',
                color: 'var(--ink)',
                minHeight: '52px',
              }}
            >
              Ask my AI
            </a>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-2 text-[14.5px]"
            style={{ color: 'var(--muted)' }}
          >
            <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--ink)' }}>
              <span
                className="live-dot w-[8px] h-[8px] rounded-full inline-block"
                style={{ background: '#3F8F6B' }}
              />
              {PROFILE.availability}
            </span>
            <span>{PROFILE.currentRoleShort}</span>
            <span>{PROFILE.collegeShort}</span>
          </div>
        </div>

        {/* Clean Framed Editorial Portrait */}
        <figure
          className="reveal lg:col-span-5 m-0 flex flex-col items-center lg:items-end"
          style={{ animationDelay: '0.12s' }}
        >
          <div className="w-[300px] sm:w-[340px] lg:w-[370px]">
            <div className="relative w-full h-[375px] sm:h-[420px] lg:h-[450px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 pointer-events-none"
                style={{
                  borderRadius: '185px 185px 22px 22px',
                  border: '1px solid var(--line)',
                }}
              />
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  borderRadius: '185px 185px 22px 22px',
                  background: 'var(--chip)',
                  border: '1px solid var(--line)',
                }}
              >
                <img
                  src={PROFILE.image}
                  alt="Portrait of Keerthi N"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption
              className="mt-5 flex items-center justify-between text-[12px] font-mono-code"
              style={{ color: 'var(--muted)' }}
            >
              <span>FIG. 01 — KEERTHI N.</span>
              <span>MYSORE / BLR</span>
            </figcaption>
          </div>
        </figure>
      </section>

      {/* Full-Bleed Measured Metrics Ledger */}
      <section
        className="w-full"
        style={{
          borderTop: '1px solid var(--line)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((st) => (
            <div key={st.label} className="ledger-cell ledger-cell-4 flex flex-col gap-2">
              <div className="font-serif-display text-[44px] md:text-[52px] font-semibold leading-none tracking-[-0.02em]">
                {st.value}
              </div>
              <div className="text-[14.5px]" style={{ color: 'var(--muted)' }}>
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Editorial Tech Ribbon */}
      <div
        className="w-full overflow-hidden py-4"
        style={{ borderBottom: '1px solid var(--line)' }}
      >
        <div
          className="track flex items-center gap-8 w-max font-mono-code text-[13.5px]"
          style={{ color: 'var(--muted)' }}
        >
          {marqueeItems.map((tech, idx) => (
            <span key={`${tech}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{tech}</span>
              <span style={{ color: 'var(--accent)' }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* 01 · Selected Work — Broadsheet Index (No Cards) */}
      <section id="work" className="max-w-[1360px] mx-auto px-6 md:px-10 pt-16 pb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-9">
          <div className="flex items-baseline gap-4">
            <span className="font-mono-code text-[14.5px]" style={{ color: 'var(--accent)' }}>
              01
            </span>
            <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[48px] leading-tight tracking-[-0.02em]">
              Selected work
            </h2>
          </div>
          <span className="font-mono-code text-[13.5px]" style={{ color: 'var(--muted)' }}>
            4 systems · evaluated &amp; shipped
          </span>
        </div>

        <div style={{ borderBottom: '1px solid var(--line)' }}>
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-row py-9 md:py-11 lg:-mx-5 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              style={{ borderTop: '1px solid var(--line)' }}
            >
              {/* Left Rail: Index, Category, Measured Outcome */}
              <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start items-baseline lg:items-start gap-3">
                <div className="flex items-center gap-2 font-mono-code text-[12.5px] tracking-[1.4px] font-semibold">
                  <span style={{ color: 'var(--muted)' }}>{project.num}</span>
                  <span style={{ color: 'var(--line)' }}>/</span>
                  <span style={{ color: 'var(--accent)' }}>{project.tag}</span>
                </div>

                <div className="lg:mt-4 text-right lg:text-left">
                  <div
                    className="font-serif-display text-[32px] md:text-[40px] font-semibold leading-none tracking-[-0.02em]"
                    style={{ color: 'var(--ink)' }}
                  >
                    {project.metricBig}
                  </div>
                  <div className="text-[13.5px] mt-1.5" style={{ color: 'var(--muted)' }}>
                    {project.metricLabel}
                  </div>
                </div>
              </div>

              {/* Center Rail: Title, Summary, Evidence, Stack */}
              <div className="lg:col-span-6 flex flex-col gap-3.5 min-w-0">
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setActiveModalId(project.id)}
                    className="project-title p-0 m-0 bg-transparent border-0 text-left font-serif-display font-semibold text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] cursor-pointer"
                    style={{ color: 'var(--ink)' }}
                  >
                    {project.name}
                  </button>
                </h3>

                <p className="m-0 text-[17px] leading-[1.65]" style={{ color: 'var(--ink)' }}>
                  {project.summary}
                </p>

                <p
                  className="m-0 pl-4 text-[15px] leading-[1.6]"
                  style={{
                    color: 'var(--muted)',
                    borderLeft: '2px solid var(--accent)',
                  }}
                >
                  {project.evidence}
                </p>

                <div className="font-mono-code text-[13px] pt-1" style={{ color: 'var(--muted)' }}>
                  {project.stack}
                </div>
              </div>

              {/* Right Rail: Code & Demo (only when liveDemo exists) */}
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-3 pt-1">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-5 rounded-full font-semibold text-[14.5px] transition-opacity hover:opacity-90"
                    style={{
                      minHeight: '42px',
                      background: 'var(--navy)',
                      color: '#F7F2E9',
                    }}
                  >
                    Demo ↗
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center px-5 rounded-full font-semibold text-[14.5px] transition-all ${
                    project.liveDemo ? 'hover:-translate-y-0.5' : 'hover:opacity-90'
                  }`}
                  style={
                    project.liveDemo
                      ? {
                          minHeight: '42px',
                          border: '1px solid var(--ink)',
                          background: 'transparent',
                          color: 'var(--ink)',
                        }
                      : {
                          minHeight: '42px',
                          background: 'var(--navy)',
                          color: '#F7F2E9',
                        }
                  }
                >
                  Code →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 02 · How I work — Hairline Editorial Columns */}
      <section id="approach" className="max-w-[1360px] mx-auto px-6 md:px-10 py-14">
        <div className="flex items-baseline gap-4 mb-9">
          <span className="font-mono-code text-[14.5px]" style={{ color: 'var(--accent)' }}>
            02
          </span>
          <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[48px] leading-tight tracking-[-0.02em]">
            How I work
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{
            borderTop: '1px solid var(--line)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          {APPROACH.map((item) => (
            <div key={item.numeral} className="ledger-cell ledger-cell-3 flex flex-col gap-3">
              <div
                className="font-serif-display italic text-[38px] leading-none"
                style={{ color: 'var(--accent)' }}
              >
                {item.numeral}
              </div>
              <h3 className="m-0 font-serif-display font-semibold text-[25px] leading-snug">
                {item.title}
              </h3>
              <p className="m-0 text-[16px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · Ask my AI */}
      <section id="ask" className="max-w-[1360px] mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-mono-code text-[14.5px]" style={{ color: 'var(--accent)' }}>
                03
              </span>
              <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[48px] leading-tight tracking-[-0.02em]">
                Ask my AI
              </h2>
            </div>
            <p className="m-0 text-[17.5px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
              Try a command, or ask about my work. Answers come from my resume and project READMEs, using the same retrieval approach as LectureLens.
            </p>
          </div>

          <div className="lg:col-span-7">
            <AskTerminal />
          </div>
        </div>
      </section>

      {/* 04 · Journey & Toolkit */}
      <section id="journey" className="max-w-[1360px] mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-mono-code text-[14.5px]" style={{ color: 'var(--accent)' }}>
                04
              </span>
              <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[48px] leading-tight tracking-[-0.02em]">
                Journey
              </h2>
            </div>

            <div
              className="ml-[7px] flex flex-col gap-8"
              style={{ borderLeft: '1.5px solid var(--line)' }}
            >
              {JOURNEY.map((entry) => (
                <div key={entry.title} className="relative pl-[26px]">
                  <span
                    className="absolute -left-[8px] top-[5px] w-3.5 h-3.5 rounded-full"
                    style={
                      entry.active
                        ? { background: 'var(--accent)' }
                        : {
                            background: 'var(--bg)',
                            border: '2px solid var(--accent)',
                            boxSizing: 'border-box',
                          }
                    }
                  />
                  <div
                    className="font-mono-code text-[12.5px] font-semibold"
                    style={{ color: 'var(--muted)' }}
                  >
                    {entry.period}
                  </div>
                  <div className="font-serif-display text-[24px] font-semibold my-1">
                    {entry.title}
                  </div>
                  {entry.description && (
                    <div className="text-[16px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
                      {entry.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Toolkit Index */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="m-0 font-serif-display font-semibold text-[30px] mb-1">Toolkit</h3>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {TOOLKIT.map((group) => (
                <div
                  key={group.title}
                  className="py-4 flex flex-col gap-1.5"
                  style={{ borderBottom: '1px solid var(--line)' }}
                >
                  <div
                    className="font-mono-code text-[12.5px] tracking-[1.5px] font-semibold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {group.title}
                  </div>
                  <div className="text-[15.5px] leading-[1.6]" style={{ color: 'var(--ink)' }}>
                    {group.items.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Navy Editorial Closing Spread */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-10 pt-8 pb-16">
        <div
          className="px-8 py-12 md:px-14 md:py-16 flex flex-col items-start gap-6"
          style={{
            background: 'var(--navy)',
            color: '#F7F2E9',
            borderRadius: '24px',
          }}
        >
          <div
            className="font-mono-code text-[13px] tracking-[2px] font-semibold"
            style={{ color: '#E3A27E' }}
          >
            AVAILABLE FOR AI/ML INTERNSHIPS
          </div>
          <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[54px] leading-[1.04] tracking-[-0.02em]">
            Let&apos;s build something{' '}
            <em className="italic font-medium" style={{ color: '#E3A27E' }}>
              measurable
            </em>
            .
          </h2>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-7 rounded-full border-0 font-semibold text-[15.5px] cursor-pointer"
              style={{
                minHeight: '50px',
                background: '#F7F2E9',
                color: '#1F3A5F',
              }}
            >
              {copied ? 'Email copied ✓' : 'Copy my email'}
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 rounded-full inline-flex items-center font-semibold text-[15.5px]"
              style={{
                minHeight: '50px',
                border: '1px solid #8FA3BC',
                color: '#F7F2E9',
              }}
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 rounded-full inline-flex items-center font-semibold text-[15.5px]"
              style={{
                minHeight: '50px',
                border: '1px solid #8FA3BC',
                color: '#F7F2E9',
              }}
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 rounded-full inline-flex items-center font-semibold text-[15.5px]"
              style={{
                minHeight: '50px',
                border: '1px solid #8FA3BC',
                color: '#F7F2E9',
              }}
            >
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* Full-Bleed Colophon Footer */}
      <footer
        className="w-full"
        style={{ borderTop: '1px solid var(--line)', color: 'var(--muted)' }}
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-7 flex flex-wrap justify-between gap-3 text-[14px]">
          <span>© 2026 Keerthi N · Mysore, India</span>
          <span className="font-mono-code">tip: type &apos;help&apos; in the terminal</span>
        </div>
      </footer>

      <CaseStudyModal project={modalProject} onClose={() => setActiveModalId(null)} />
    </div>
  );
}

export default App;
