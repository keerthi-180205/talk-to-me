import React, { useState, useEffect, useRef } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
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
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState('typing');
  const [countProgress, setCountProgress] = useState(0);
  const [activeModalId, setActiveModalId] = useState(null);
  const [copied, setCopied] = useState(false);
  const [leetcode, setLeetcode] = useState({ totalSolved: 140, mediumSolved: 76 });

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 });

  // Global spring reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });



  // StrictMode-safe typewriter effect
  // Soft glow that follows the mouse (fine pointers only, skipped for reduced motion)
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return undefined;
    const root = document.documentElement;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty('--mx', `${e.clientX}px`);
        root.style.setProperty('--my', `${e.clientY}px`);
        root.style.setProperty('--spot', '1');
      });
    };
    const onLeave = () => root.style.setProperty('--spot', '0');
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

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
      <div className="relative min-h-screen overflow-x-clip" style={{ color: 'var(--ink)' }}>
        <div className="wallpaper" aria-hidden="true">
          <i />
          <i />
          <i />
          <b className="spotlight" />
        </div>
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
          className="glass-bar sticky top-0 z-10 w-full"
        >
          <nav className="max-w-[1360px] mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-y-3 gap-x-6">
            <motion.a
              href="#top"
              whileHover={{ x: 2 }}
              className="font-mono-code font-semibold text-[20.5px] md:text-[22px] tracking-[-0.02em]"
              style={{ color: 'var(--ink)' }}
            >
              <span style={{ color: 'var(--green)' }}>keerthi</span>
              <span style={{ color: 'var(--muted)' }}>@</span>
              <span style={{ color: 'var(--blue)' }}>portfolio</span>
              <span style={{ color: 'var(--muted)' }}>:~$</span>
              <span className="caret" style={{ color: 'var(--green)' }}>▍</span>
            </motion.a>

            <div className="order-3 w-full pt-3 border-t border-[var(--line)] sm:border-t-0 flex items-center justify-between sm:justify-start gap-5 md:gap-8 text-[14px] sm:order-none sm:w-auto sm:pt-0 sm:ml-auto sm:mr-2">
              <a className="ul" href="#work" style={{ color: 'var(--ink)' }}>
                ./work
              </a>
              <a className="ul" href="#approach" style={{ color: 'var(--ink)' }}>
                ./approach
              </a>
              <a className="ul" href="#ask" style={{ color: 'var(--ink)' }}>
                ./ask-ai
              </a>
              <a className="ul" href="#journey" style={{ color: 'var(--ink)' }}>
                ./journey
              </a>
            </div>

            <div className="flex items-center gap-3">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                href={PROFILE.resumeUrl}
                download="Keerthi_N_Resume.pdf"
                className="inline-flex items-center rounded-md font-semibold px-5 text-[13.5px]"
                style={{
                  background: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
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
          className="max-w-[1360px] mx-auto px-6 md:px-10 pt-12 md:pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
        >
          <div className="lg:col-span-7 flex flex-col gap-6 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="font-mono-code text-[11.5px] sm:text-[12px] tracking-[2px] font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              # {PROFILE.eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className="m-0 font-mono-code font-semibold text-[28.5px] sm:text-[38px] lg:text-[49px] leading-[1.03] tracking-[-0.02em]"
            >
              {PROFILE.headlinePrefix}{' '}
              <span className="relative inline-block">
                <em className="italic font-medium" style={{ color: 'var(--mauve)' }}>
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
                    stroke="var(--mauve)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.85, delay: 0.45, ease: EASE }}
                  />
                </svg>
              </span>
              {' '}
              {PROFILE.headlineContinuation}
              <br />
              {PROFILE.headlineSuffix}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="m-0 font-mono-code text-[14px] sm:text-[15.5px] min-h-[26px]"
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
              className="m-0 text-[15px] md:text-[16px] leading-[1.65] max-w-[640px]"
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
                className="inline-flex items-center px-7 rounded-md font-semibold text-[14.5px]"
                style={{
                  background: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                  minHeight: '52px',
                }}
              >
                See my work ↓
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#ask"
                className="inline-flex items-center px-7 rounded-md font-semibold text-[14.5px]"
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
              className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-2 text-[13.5px]"
              style={{ color: 'var(--muted)' }}
            >
              <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--ink)' }}>
                <span
                  className="live-dot w-[8px] h-[8px] rounded-full inline-block"
                  style={{ background: 'var(--green)' }}
                />
                {PROFILE.availability}
              </span>
              <span>{PROFILE.currentRoleShort}</span>
              <span>{PROFILE.collegeShort}</span>
            </motion.div>
          </div>

          {/* Round portrait */}
          <figure className="lg:col-span-5 m-0 flex flex-col items-center lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
              className="w-[260px] sm:w-[300px] lg:w-[340px]"
            >
              <div
                className="avatar w-full aspect-square overflow-hidden rounded-full"
                style={{
                  background: 'var(--chip)',
                  border: '1px solid var(--glass-edge)',
                  boxShadow: '0 18px 44px var(--glass-shadow)',
                }}
              >
                <img
                  src={PROFILE.image}
                  alt="Portrait of Keerthi N"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <figcaption
                className="mt-5 flex items-center justify-between text-[11.5px] font-mono-code"
                style={{ color: 'var(--muted)' }}
              >
                <span>~/profile.jpg</span>
                <span>BENGALURU, INDIA</span>
              </figcaption>
            </motion.div>
          </figure>
        </section>

        {/* Full-Bleed Measured Metrics Ledger */}
        <section
          ref={statsRef}
          className="glass-bar w-full"
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((st, idx) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="stat-cell ledger-cell ledger-cell-4 flex flex-col gap-2"
              >
                <div className="font-mono-code text-[30px] md:text-[35.5px] font-semibold leading-none tracking-[-0.02em]">
                  {st.value}
                </div>
                <div className="text-[13.5px]" style={{ color: 'var(--muted)' }}>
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
            className="track flex items-center gap-8 w-max font-mono-code text-[12.5px]"
            style={{ color: 'var(--muted)' }}
          >
            {marqueeItems.map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="tech-chip inline-flex items-center gap-8 whitespace-nowrap"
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
              <span className="font-mono-code text-[13.5px]" style={{ color: 'var(--accent)' }}>
                $ ls ./work
              </span>
              <h2 className="m-0 font-mono-code font-semibold text-[26px] md:text-[32.5px] leading-tight tracking-[-0.02em]">
                Selected work
              </h2>
            </div>
            <span className="font-mono-code text-[12.5px]" style={{ color: 'var(--muted)' }}>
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
                  <div className="flex items-center gap-2 font-mono-code text-[11.5px] tracking-[1.4px] font-semibold">
                    <span style={{ color: 'var(--muted)' }}>{project.num}</span>
                    <span style={{ color: 'var(--line)' }}>/</span>
                    <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                      {project.liveDemo && (
                        <span
                          className="live-dot w-[7px] h-[7px] rounded-full inline-block"
                          style={{ background: 'var(--green)' }}
                        />
                      )}
                      {project.tag}
                    </span>
                  </div>

                  <div className="lg:mt-4 text-right lg:text-left">
                    <div
                      className="font-mono-code text-[22px] md:text-[27px] font-semibold leading-none tracking-[-0.02em]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {project.metricBig}
                    </div>
                    <div className="text-[12.5px] mt-1.5" style={{ color: 'var(--muted)' }}>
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
                      className="project-title p-0 m-0 bg-transparent border-0 text-left font-mono-code font-semibold text-[23px] md:text-[23px] leading-[1.15] tracking-[-0.02em] cursor-pointer transition-transform duration-300 group-hover/row:translate-x-1"
                      style={{ color: 'var(--ink)' }}
                    >
                      {project.name}
                    </button>
                  </h3>

                  <p className="m-0 text-[14px] leading-[1.65]" style={{ color: 'var(--ink)' }}>
                    {project.summary}
                  </p>

                  <p
                    className="m-0 pl-4 text-[14px] leading-[1.6]"
                    style={{
                      color: 'var(--muted)',
                      borderLeft: '2px solid var(--accent)',
                    }}
                  >
                    {project.evidence}
                  </p>

                  <div className="font-mono-code text-[12px] pt-1" style={{ color: 'var(--muted)' }}>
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
                      className="group/demo inline-flex items-center gap-1.5 px-5 rounded-md font-semibold text-[13.5px]"
                      style={{
                        minHeight: '42px',
                        background: 'var(--btn-bg)',
                        color: 'var(--btn-fg)',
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
                    className="group/code inline-flex items-center gap-1.5 px-5 rounded-md font-semibold text-[13.5px]"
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
                            background: 'var(--btn-bg)',
                            color: 'var(--btn-fg)',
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
            <span className="font-mono-code text-[13.5px]" style={{ color: 'var(--accent)' }}>
              $ cat how-i-work.md
            </span>
            <h2 className="m-0 font-mono-code font-semibold text-[26px] md:text-[32.5px] leading-tight tracking-[-0.02em]">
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
                className="group approach-cell ledger-cell ledger-cell-3 flex flex-col gap-3"
              >
                <div
                  className="font-mono-code italic text-[26px] leading-none transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.numeral}
                </div>
                <h3 className="m-0 font-mono-code font-semibold text-[20.5px] leading-snug">
                  {item.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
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
                <span className="font-mono-code text-[13.5px]" style={{ color: 'var(--accent)' }}>
                  $ ask --ai
                </span>
                <h2 className="m-0 font-mono-code font-semibold text-[26px] md:text-[32.5px] leading-tight tracking-[-0.02em]">
                  Ask my AI
                </h2>
              </div>
              <p className="m-0 text-[14.5px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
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
                <span className="font-mono-code text-[13.5px]" style={{ color: 'var(--accent)' }}>
                  $ git log --journey
                </span>
                <h2 className="m-0 font-mono-code font-semibold text-[26px] md:text-[32.5px] leading-tight tracking-[-0.02em]">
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
                    className="journey-entry relative pl-[26px]"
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
                      className="font-mono-code text-[11.5px] font-semibold"
                      style={{ color: 'var(--muted)' }}
                    >
                      {entry.period}
                    </div>
                    <div className="font-mono-code text-[19.5px] font-semibold my-1">
                      {entry.title}
                    </div>
                    {entry.description && (
                      <div className="text-[15px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
                        {entry.description}
                      </div>
                    )}
                    {entry.points && (
                      <ul
                        className="m-0 mt-1 p-0 list-none flex flex-col gap-2 text-[14px] leading-[1.65]"
                        style={{ color: 'var(--muted)' }}
                      >
                        {entry.points.map((point) => (
                          <li key={point} className="relative pl-5">
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-0"
                              style={{ color: 'var(--green)' }}
                            >
                              ›
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Editorial Toolkit Index */}
            <div className="lg:col-span-5 flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex items-baseline gap-4 mb-8"
              >
                <span className="font-mono-code text-[13.5px]" style={{ color: 'var(--accent)' }}>
                  $ which toolkit
                </span>
                <h2 className="m-0 font-mono-code font-semibold text-[26px] md:text-[32.5px] leading-tight tracking-[-0.02em]">
                  Toolkit
                </h2>
              </motion.div>
              <div style={{ borderTop: '1px solid var(--line)' }}>
                {TOOLKIT.map((group, idx) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                    className="toolkit-row py-4 flex flex-col gap-1.5"
                    style={{ borderBottom: '1px solid var(--line)' }}
                  >
                    <div
                      className="font-mono-code text-[11.5px] tracking-[1.5px] font-semibold"
                      style={{ color: 'var(--accent)' }}
                    >
                      {group.title}
                    </div>
                    <div className="text-[14.5px] leading-[1.6]" style={{ color: 'var(--ink)' }}>
                      {group.items.join(' · ')}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Navy Editorial Closing Spread */}
        <section id="contact" className="max-w-[1360px] mx-auto px-6 md:px-10 pt-8 pb-16 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="glass relative overflow-hidden"
            style={{ borderRadius: '12px' }}
          >
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <span className="w-[10px] h-[10px] rounded-full inline-block" style={{ background: 'var(--red)' }} />
              <span className="w-[10px] h-[10px] rounded-full inline-block" style={{ background: 'var(--yellow)' }} />
              <span className="w-[10px] h-[10px] rounded-full inline-block" style={{ background: 'var(--green)' }} />
              <span className="ml-2 text-[11.5px] font-mono-code" style={{ color: 'var(--muted)' }}>
                keerthi@portfolio: ~/contact
              </span>
            </div>

            <div className="px-6 py-10 md:px-12 md:py-14 flex flex-col items-start gap-5">
              <div className="font-mono-code text-[12.5px]" style={{ color: 'var(--muted)' }}>
                <span style={{ color: 'var(--green)' }}>keerthi@portfolio</span>
                <span>:</span>
                <span style={{ color: 'var(--blue)' }}>~/contact</span>
                <span>$ </span>
                <span style={{ color: 'var(--ink)' }}>./open-to-work.sh</span>
              </div>
              <div
                className="font-mono-code text-[12px] tracking-[2px] font-semibold"
                style={{ color: 'var(--green)' }}
              >
                # AVAILABLE FOR AI/ML INTERNSHIPS
              </div>
              <h2 className="m-0 font-mono-code font-semibold text-[26px] md:text-[36.5px] leading-[1.1] tracking-[-0.02em]">
                Let&apos;s build something{' '}
                <em className="italic font-medium" style={{ color: 'var(--mauve)' }}>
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
                  className="px-6 rounded-md border-0 font-semibold text-[13.5px] cursor-pointer"
                  style={{ minHeight: '46px', background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  {copied ? 'Email copied ✓' : 'Copy my email'}
                </motion.button>
                {[
                  ['GitHub', PROFILE.github],
                  ['LinkedIn', PROFILE.linkedin],
                  ['YouTube', PROFILE.youtube],
                ].map(([label, href]) => (
                  <motion.a
                    key={label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 rounded-md inline-flex items-center font-semibold text-[13.5px]"
                    style={{ minHeight: '46px', border: '1px solid var(--line)', color: 'var(--ink)' }}
                  >
                    {label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Full-Bleed Colophon Footer */}
        <footer
          className="glass-bar w-full"
          style={{ color: 'var(--muted)' }}
        >
          <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-7 flex flex-wrap justify-between gap-3 text-[13px]">
            <span>
              <span style={{ color: 'var(--green)' }}>keerthi@portfolio</span>
              <span>:~$ </span>
              <span style={{ color: 'var(--ink)' }}>echo &quot;© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}&quot;</span>
              <span className="caret" style={{ color: 'var(--green)' }}> ▍</span>
            </span>
            <span className="font-mono-code"># tip: type &apos;help&apos; in the terminal</span>
          </div>
        </footer>

        <CaseStudyModal project={modalProject} onClose={() => setActiveModalId(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
