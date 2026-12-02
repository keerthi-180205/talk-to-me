import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-30 flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
          style={{ background: 'rgba(15, 18, 24, 0.58)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-scroll w-full max-w-[660px] max-h-[85vh] overflow-y-auto p-6 md:p-9 flex flex-col gap-[18px]"
            style={{
              background: 'var(--panel)',
              color: 'var(--ink)',
              border: '1px solid var(--line)',
              borderRadius: '24px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <div
                  className="font-mono-code text-[12px] font-semibold tracking-[1.5px] uppercase mb-1.5"
                  style={{ color: 'var(--accent)' }}
                >
                  {project.shortTag} · {project.metric}
                </div>
                <h3 className="m-0 font-serif-display font-semibold text-[26px] md:text-[32px] leading-tight">
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[15px] cursor-pointer shrink-0 hover:opacity-75 transition-opacity"
                style={{
                  border: '1px solid var(--line)',
                  background: 'transparent',
                  color: 'var(--ink)',
                }}
              >
                ✕
              </button>
            </div>

            <div>
              <div
                className="font-mono-code text-[12px] tracking-[1.5px] font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                PROBLEM
              </div>
              <p className="mt-1.5 mb-0 leading-[1.65]" style={{ color: 'var(--ink)' }}>
                {project.problem}
              </p>
            </div>

            <div>
              <div
                className="font-mono-code text-[12px] tracking-[1.5px] font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                WHAT I BUILT
              </div>
              <p className="mt-1.5 mb-0 leading-[1.65]" style={{ color: 'var(--ink)' }}>
                {project.built}
              </p>
            </div>

            <div>
              <div
                className="font-mono-code text-[12px] tracking-[1.5px] font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                RESULT
              </div>
              <p className="mt-1.5 mb-0 leading-[1.65]" style={{ color: 'var(--ink)' }}>
                {project.result}
              </p>
            </div>

            <p className="m-0 font-mono-code text-[13px]" style={{ color: 'var(--muted)' }}>
              {project.stack}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveDemo && (
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center font-semibold px-5 rounded-full text-[14.5px]"
                  style={{
                    minHeight: '44px',
                    background: 'var(--navy)',
                    color: '#F7F2E9',
                  }}
                >
                  Demo ↗
                </motion.a>
              )}
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-semibold px-5 rounded-full text-[14.5px]"
                style={
                  project.liveDemo
                    ? {
                        minHeight: '44px',
                        border: '1px solid var(--ink)',
                        color: 'var(--ink)',
                      }
                    : {
                        minHeight: '44px',
                        background: 'var(--navy)',
                        color: '#F7F2E9',
                      }
                }
              >
                Code →
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
