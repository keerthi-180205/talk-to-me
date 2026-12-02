import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { resolveTerminalQuery } from '../data/portfolioData';

const QUICK_COMMANDS = ['help', 'about', 'projects', 'stack', 'contact'];

export function AskTerminal() {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState([
    { id: 0, kind: 'out', text: "Hi! Type 'help', or tap a command below." },
  ]);
  const logRef = useRef(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const reply = resolveTerminalQuery(trimmed);
    const cmdId = nextId.current++;
    const outId = nextId.current++;
    setLines((prev) =>
      [...prev, { id: cmdId, kind: 'cmd', text: `➜ ${trimmed}` }, { id: outId, kind: 'out', text: reply }].slice(-16)
    );
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full font-mono-code text-[13.5px] overflow-hidden"
      style={{
        background: 'var(--panel)',
        border: '1px solid var(--line)',
        borderRadius: '20px',
        boxShadow: '0 20px 50px var(--shadow-term)',
      }}
    >
      {/* Window bar */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid var(--line)' }}
      >
        <div className="flex items-center gap-2">
          <span className="w-[10px] h-[10px] rounded-full inline-block" style={{ background: '#E5786D' }} />
          <span className="w-[10px] h-[10px] rounded-full inline-block" style={{ background: '#E9B949' }} />
          <span className="w-[10px] h-[10px] rounded-full inline-block" style={{ background: '#6FBF73' }} />
          <span className="ml-2 text-[12.5px]" style={{ color: 'var(--muted)' }}>
            ask-keerthi
          </span>
        </div>
        <button
          type="button"
          onClick={() => runCommand('clear')}
          className="text-[12px] bg-transparent border-0 cursor-pointer hover:opacity-75 transition-opacity"
          style={{ color: 'var(--muted)' }}
        >
          clear
        </button>
      </div>

      {/* Output */}
      <div
        ref={logRef}
        className="editorial-scroll p-4 md:p-[18px] flex flex-col gap-2 min-h-[210px] max-h-[250px] overflow-y-auto"
      >
        {lines.length === 0 ? (
          <div style={{ color: 'var(--muted)' }}>
            Terminal cleared. Type &apos;help&apos; or ask a question.
          </div>
        ) : (
          lines.map((line) => (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              style={{
                color: line.kind === 'cmd' ? 'var(--accent)' : 'var(--ink)',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.6,
              }}
            >
              {line.text}
            </motion.div>
          ))
        )}
      </div>

      {/* Quick command pills */}
      <div className="flex flex-wrap gap-2 px-4 md:px-[18px] pb-3">
        {QUICK_COMMANDS.map((cmd) => (
          <motion.button
            key={cmd}
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => runCommand(cmd)}
            className="font-mono-code text-[12.5px] cursor-pointer"
            style={{
              minHeight: '34px',
              padding: '0 12px',
              borderRadius: '999px',
              border: '1px solid var(--line)',
              background: 'var(--chip)',
              color: 'var(--ink)',
            }}
          >
            {cmd}
          </motion.button>
        ))}
      </div>

      {/* Prompt input */}
      <label
        htmlFor="term-in"
        className="flex items-center gap-2 px-4 md:px-[18px] py-3 relative"
        style={{ borderTop: '1px solid var(--line)' }}
      >
        <span style={{ color: 'var(--accent)' }}>➜</span>
        <span className="sr-only">Ask a question or type a command</span>
        <input
          id="term-in"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') runCommand(input);
          }}
          placeholder="type 'help' or ask a question"
          className="flex-1 min-h-[30px] bg-transparent border-0 outline-none font-mono-code text-[13.5px]"
          style={{ color: 'var(--ink)' }}
        />
      </label>
    </motion.div>
  );
}
