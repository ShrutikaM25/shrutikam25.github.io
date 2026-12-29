import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';
import { caseStudies } from '../../utils/data/case-studies';

// Literal class names so Tailwind can see them
const GRID_COLS = { 1: 'sm:max-w-xs', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' };

const Block = ({ title, children }) => (
  <div className="border-b border-white/10 pb-8 last:border-b-0 last:pb-0">
    <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
    {children}
  </div>
);

const CheckList = ({ items, tone }) => (
  <ul className="mt-4 space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-slate-300">
        <FiCheck className={`mt-1 shrink-0 ${tone}`} aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const CaseStudyDialog = ({ study, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-ink-800 p-6 shadow-2xl shadow-black/60 sm:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10"
        >
          <FiX />
        </button>

        <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">Case study</p>
        <h2 id="case-study-title" className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          {study.title}
        </h2>
        <p className="mt-2 text-lg text-slate-400">{study.subtitle}</p>

        <div className="mt-8 space-y-8">
          <Block title="Problem">
            <p className="mt-3 leading-relaxed text-slate-300">{study.problem}</p>
          </Block>

          <Block title="Solution">
            <p className="mt-3 leading-relaxed text-slate-300">{study.solution}</p>
          </Block>

          {study.results?.length > 0 && (
            <Block title="Results">
              <div className={`mt-4 grid gap-3 ${GRID_COLS[study.results.length] || GRID_COLS[3]}`}>
                {study.results.map((result) => (
                  <div key={result.label} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                    <p className="text-gradient font-display text-2xl font-bold">{result.metric}</p>
                    <p className="mt-1 text-sm text-slate-400">{result.label}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          <Block title="Tech stack">
            <div className="mt-4 flex flex-wrap gap-2">
              {study.techStack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </Block>

          {study.challenges?.length > 0 && (
            <Block title="Challenges solved">
              <CheckList items={study.challenges} tone="text-cyan-300" />
            </Block>
          )}

          {study.learnings?.length > 0 && (
            <Block title="Key learnings">
              <CheckList items={study.learnings} tone="text-emerald-300" />
            </Block>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const CaseStudyModal = ({ projectId, onClose }) => {
  const study = projectId ? caseStudies[projectId] : null;
  return <AnimatePresence>{study && <CaseStudyDialog study={study} onClose={onClose} />}</AnimatePresence>;
};

export default CaseStudyModal;
