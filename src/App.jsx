import React, { useState, useEffect, useRef } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
} from 'framer-motion';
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

const EASE = [0.22, 1, 0.36, 1];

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
  const [activeModalId, setActiveModalId] = useState(null);
  const [copied, setCopied] = useState(false);
  const [leetcode, setLeetcode] = useState({ totalSolved: 140, mediumSolved: 76 });

  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 });

  // Global spring reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Hero depth parallax on scroll
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(heroScroll, [0, 1], [0, -28]);
  const badgeTopY = useTransform(heroScroll, [0, 1], [0, -52]);
  const badgeBottomY = useTransform(heroScroll, [0, 1], [0, -18]);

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

  // StrictMode-safe typewriter effect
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

  // Trigger counter animation smoothly once stats strip is visible
  useEffect(() => {
    if (!statsInView) return undefined;
    const counter = setInterval(() => {
      setCountProgress((prev) => {
        const next = Math.min(1, prev + 0.045);
        if (next >= 1) clearInterval(counter);
        return next;
      });
    }, 32);
    return () => clearInterval(counter);
  }, [statsInView]);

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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
        {/* Top Spring Reading Progress Rule */}
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] z-20"
          style={{
            scaleX,
            transformOrigin: '0%',
            background: 'var(--accent)',
          }}
        />

        {/* Sticky Editorial Masthead */}
        <header
          className="sticky top-0 z-10 w-full backdrop-blur-md"
          style={{
            background: dark ? 'rgba(26, 23, 20, 0.90)' : 'rgba(247, 242, 233, 0.90)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <nav className="max-w-[1360px] mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-y-3 gap-x-6">
            <motion.a
              href="#top"
              whileHover={{ x: 2 }}
              className="font-serif-display font-semibold text-[25px] md:text-[27px] tracking-[-0.02em]"
              style={{ color: 'var(--ink)' }}
            >
              {PROFILE.name}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </motion.a>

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
              <motion.button
                type="button"
                whileHover={{ rotate: 15 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setDark((d) => !d)}
                aria-label="Switch light or dark theme"
                className="w-10 h-10 rounded-full text-[15px] cursor-pointer flex items-center justify-center"
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--panel)',
                  color: 'var(--ink)',
                }}
              >
                {dark ? '☀' : '☾'}
              </motion.button>
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                href={PROFILE.resumeUrl}
                download="Keerthi_N_Resume.pdf"
                className="inline-flex items-center rounded-full font-semibold px-5 text-[14.5px]"
                style={{
                  background: 'var(--navy)',
                  color: '#F7F2E9',
                  minHeight: '42px',
                }}
              >
                Resume ↓
              </motion.a>
            </div>
          </nav>
        </header>

        {/* Hero Editorial Spread */}
        <section
          id="top"
          ref={heroRef}
          className="max-w-[1360px] mx-auto px-6 md:px-10 pt-12 md:pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
        >
          <div className="lg:col-span-7 flex flex-col gap-6 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="font-mono-code text-[12.5px] sm:text-[13px] tracking-[2px] font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              {PROFILE.eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="m-0 font-serif-display font-semibold text-[42px] sm:text-[56px] lg:text-[72px] leading-[1.03] tracking-[-0.03em]"
            >
              {PROFILE.headlinePrefix}
              <span className="relative inline-block">
                <em className="italic font-medium" style={{ color: 'var(--accent)' }}>
                  {PROFILE.headlineEmphasis}
                </em>
                {/* Self-drawing editorial ink underline */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  fill="none"
                  className="absolute left-0 -bottom-1.5 w-full h-[10px] pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3 10.5C68 3.5 148 2.5 217 8.5"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.85, delay: 0.45, ease: EASE }}
                  />
                </svg>
              </span>
              {PROFILE.headlineSuffix}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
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
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
              className="m-0 text-[18px] md:text-[19.5px] leading-[1.65] max-w-[640px]"
              style={{ color: 'var(--muted)' }}
            >
              {PROFILE.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#work"
                className="inline-flex items-center px-7 rounded-full font-semibold text-[15.5px]"
                style={{
                  background: 'var(--navy)',
                  color: '#F7F2E9',
                  minHeight: '52px',
                }}
              >
                See my work ↓
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#ask"
                className="inline-flex items-center px-7 rounded-full font-semibold text-[15.5px]"
                style={{
                  border: '1.5px solid var(--ink)',
                  color: 'var(--ink)',
                  minHeight: '52px',
                }}
              >
                Ask my AI
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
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
            </motion.div>
          </div>

          {/* Portrait with Parallax & Floating Metric Badges */}
          <figure className="lg:col-span-5 m-0 flex flex-col items-center lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
              style={{ y: portraitY }}
              className="relative w-[290px] sm:w-[330px] lg:w-[360px]"
            >
              {/* Drifting editorial star marks */}
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -7, 0], rotate: [0, 14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:block absolute -right-5 top-10 text-[18px] pointer-events-none select-none z-10"
                style={{ color: 'var(--accent)' }}
              >
                ✦
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 6, 0], rotate: [0, -12, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                className="hidden sm:block absolute -left-4 bottom-24 text-[14px] pointer-events-none select-none z-10"
                style={{ color: 'var(--navy)' }}
              >
                ✦
              </motion.span>

              {/* Arch portrait frame */}
              <div className="relative w-full h-[365px] sm:h-[410px] lg:h-[440px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 pointer-events-none"
                  style={{
                    borderRadius: '180px 180px 22px 22px',
                    border: '1px solid var(--line)',
                  }}
                />
                <div
                  className="relative w-full h-full overflow-hidden"
                  style={{
                    borderRadius: '180px 180px 22px 22px',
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

                {/* Floating Stat Badge 1 (Top-Left) */}
                <motion.div
                  style={{ y: badgeTopY }}
                  className="hidden sm:block absolute -left-10 top-14 z-10"
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-3 cursor-default"
                    style={{
                      background: 'var(--panel)',
                      border: '1px solid var(--line)',
                      borderRadius: '16px',
                      boxShadow: '0 14px 32px var(--shadow-term)',
                    }}
                  >
                    <div
                      className="font-serif-display text-[26px] font-semibold leading-none"
                      style={{ color: 'var(--accent)' }}
                    >
                      20/20
                    </div>
                    <div className="text-[12px] mt-1 font-mono-code" style={{ color: 'var(--muted)' }}>
                      retrieval, LectureLens
                    </div>
                  </motion.div>
                </motion.div>

                {/* Floating Stat Badge 2 (Bottom-Right) */}
                <motion.div
                  style={{ y: badgeBottomY }}
                  className="hidden sm:block absolute -right-8 bottom-14 z-10"
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-3 cursor-default"
                    style={{
                      background: 'var(--panel)',
                      border: '1px solid var(--line)',
                      borderRadius: '16px',
                      boxShadow: '0 14px 32px var(--shadow-term)',
                    }}
                  >
                    <div
                      className="font-serif-display text-[26px] font-semibold leading-none"
                      style={{ color: 'var(--navy)' }}
                    >
                      0.92 R²
                    </div>
                    <div className="text-[12px] mt-1 font-mono-code" style={{ color: 'var(--muted)' }}>
                      Gurgaon price model
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <figcaption
                className="mt-5 flex items-center justify-between text-[12px] font-mono-code"
                style={{ color: 'var(--muted)' }}
              >
                <span>FIG. 01 — KEERTHI N.</span>
                <span>MYSORE / BLR</span>
              </figcaption>
            </motion.div>
          </figure>
        </section>

        {/* Full-Bleed Measured Metrics Ledger */}
        <section
          ref={statsRef}
          className="w-full"
          style={{
            borderTop: '1px solid var(--line)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((st, idx) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="ledger-cell ledger-cell-4 flex flex-col gap-2"
              >
                <div className="font-serif-display text-[44px] md:text-[52px] font-semibold leading-none tracking-[-0.02em]">
                  {st.value}
                </div>
                <div className="text-[14.5px]" style={{ color: 'var(--muted)' }}>
                  {st.label}
                </div>
              </motion.div>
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
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-8 whitespace-nowrap transition-colors hover:text-[var(--ink)]"
              >
                <span>{tech}</span>
                <span style={{ color: 'var(--accent)' }}>·</span>
              </span>
            ))}
          </div>
        </div>

        {/* 01 · Selected Work — Broadsheet Index (No Cards) */}
        <section id="work" className="max-w-[1360px] mx-auto px-6 md:px-10 pt-16 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-wrap items-baseline justify-between gap-4 mb-9"
          >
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
          </motion.div>

          <div style={{ borderBottom: '1px solid var(--line)' }}>
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
                className="group/row project-row py-9 md:py-11 lg:-mx-5 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                style={{ borderTop: '1px solid var(--line)' }}
              >
                {/* Left Rail: Index, Category, Measured Outcome */}
                <div className="lg:col-span-3 flex lg:flex-col justify-between lg:justify-start items-baseline lg:items-start gap-3">
                  <div className="flex items-center gap-2 font-mono-code text-[12.5px] tracking-[1.4px] font-semibold">
                    <span style={{ color: 'var(--muted)' }}>{project.num}</span>
                    <span style={{ color: 'var(--line)' }}>/</span>
                    <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                      {project.liveDemo && (
                        <span
                          className="live-dot w-[7px] h-[7px] rounded-full inline-block"
                          style={{ background: '#3F8F6B' }}
                        />
                      )}
                      {project.tag}
                    </span>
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
                      className="project-title p-0 m-0 bg-transparent border-0 text-left font-serif-display font-semibold text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em] cursor-pointer transition-transform duration-300 group-hover/row:translate-x-1"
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
                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/demo inline-flex items-center gap-1.5 px-5 rounded-full font-semibold text-[14.5px]"
                      style={{
                        minHeight: '42px',
                        background: 'var(--navy)',
                        color: '#F7F2E9',
                      }}
                    >
                      <span>Demo</span>
                      <span className="inline-block transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5">
                        ↗
                      </span>
                    </motion.a>
                  )}

                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/code inline-flex items-center gap-1.5 px-5 rounded-full font-semibold text-[14.5px]"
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
                    <span>Code</span>
                    <span className="inline-block transition-transform duration-200 group-hover/code:translate-x-1">
                      →
                    </span>
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 02 · How I work — Hairline Editorial Columns */}
        <section id="approach" className="max-w-[1360px] mx-auto px-6 md:px-10 py-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-baseline gap-4 mb-9"
          >
            <span className="font-mono-code text-[14.5px]" style={{ color: 'var(--accent)' }}>
              02
            </span>
            <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[48px] leading-tight tracking-[-0.02em]">
              How I work
            </h2>
          </motion.div>

          <div
            className="grid grid-cols-1 md:grid-cols-3"
            style={{
              borderTop: '1px solid var(--line)',
              borderBottom: '1px solid var(--line)',
            }}
          >
            {APPROACH.map((item, idx) => (
              <motion.div
                key={item.numeral}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE }}
                className="group ledger-cell ledger-cell-3 flex flex-col gap-3"
              >
                <div
                  className="font-serif-display italic text-[38px] leading-none transition-transform duration-300 group-hover:-translate-y-1"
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
              </motion.div>
            ))}
          </div>
        </section>

        {/* 03 · Ask my AI */}
        <section id="ask" className="max-w-[1360px] mx-auto px-6 md:px-10 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="lg:col-span-5 flex flex-col gap-4"
            >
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
            </motion.div>

            <div className="lg:col-span-7">
              <AskTerminal />
            </div>
          </div>
        </section>

        {/* 04 · Journey & Toolkit */}
        <section id="journey" className="max-w-[1360px] mx-auto px-6 md:px-10 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex items-baseline gap-4 mb-8"
              >
                <span className="font-mono-code text-[14.5px]" style={{ color: 'var(--accent)' }}>
                  04
                </span>
                <h2 className="m-0 font-serif-display font-semibold text-[38px] md:text-[48px] leading-tight tracking-[-0.02em]">
                  Journey
                </h2>
              </motion.div>

              <div className="relative ml-[7px] flex flex-col gap-8">
                {/* Animated vertical timeline spine */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: EASE }}
                  className="absolute left-0 top-1.5 bottom-1.5 w-[1.5px] origin-top"
                  style={{ background: 'var(--line)' }}
                />

                {JOURNEY.map((entry, idx) => (
                  <motion.div
                    key={entry.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: idx * 0.12, ease: EASE }}
                    className="relative pl-[26px]"
                  >
                    <span
                      className={`absolute -left-[6.5px] top-[5px] w-3.5 h-3.5 rounded-full ${
                        entry.active ? 'live-dot' : ''
                      }`}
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
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Editorial Toolkit Index */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="m-0 font-serif-display font-semibold text-[30px] mb-1"
              >
                Toolkit
              </motion.h3>
              <div style={{ borderTop: '1px solid var(--line)' }}>
                {TOOLKIT.map((group, idx) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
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
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Navy Editorial Closing Spread */}
        <section className="max-w-[1360px] mx-auto px-6 md:px-10 pt-8 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="px-8 py-12 md:px-14 md:py-16 flex flex-col items-start gap-6 relative overflow-hidden"
            style={{
              background: 'var(--navy)',
              color: '#F7F2E9',
              borderRadius: '24px',
            }}
          >
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, -10, 0], rotate: [0, 18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block absolute right-12 top-10 text-[28px] opacity-40 pointer-events-none select-none"
              style={{ color: '#E3A27E' }}
            >
              ✦
            </motion.span>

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
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCopyEmail}
                className="px-7 rounded-full border-0 font-semibold text-[15.5px] cursor-pointer"
                style={{
                  minHeight: '50px',
                  background: '#F7F2E9',
                  color: '#1F3A5F',
                }}
              >
                {copied ? 'Email copied ✓' : 'Copy my email'}
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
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
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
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
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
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
              </motion.a>
            </div>
          </motion.div>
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
    </MotionConfig>
  );
}

export default App;
