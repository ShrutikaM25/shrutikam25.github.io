import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiCheck } from 'react-icons/fi';
import { caseStudies } from '../../utils/data/case-studies';

const CaseStudyModal = ({ projectId, isOpen, onClose }) => {
  const study = projectId ? caseStudies[projectId] : null;

  if (!study) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-4 z-50 overflow-y-auto rounded-3xl dark:bg-ink-900 bg-white dark:border-white/10 border-slate-200 border p-8 sm:inset-[10%] lg:inset-[5%]"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-6 top-6 rounded-lg dark:border-white/10 dark:bg-white/5 border-slate-300 bg-slate-100 p-2 dark:text-white dark:hover:bg-white/10 text-slate-700 hover:bg-slate-200 transition"
            >
              <FiX className="text-xl" />
            </button>

            {/* Content */}
            <div className="max-w-4xl">
              <div className="mb-8">
                <p className="font-mono text-xs uppercase tracking-widest dark:text-cyan-300 text-cyan-600">Featured Project</p>
                <h2 className="mt-2 font-display text-4xl font-bold dark:text-white text-slate-900">{study.title}</h2>
                <p className="mt-2 text-lg dark:text-slate-400 text-slate-600">{study.subtitle}</p>
              </div>

              {/* Problem */}
              <div className="mb-8 dark:border-white/10 border-slate-300 border-b pb-8">
                <h3 className="font-display text-xl font-semibold dark:text-white text-slate-900">Problem</h3>
                <p className="mt-3 text-base leading-relaxed dark:text-slate-300 text-slate-700">{study.problem}</p>
              </div>

              {/* Solution */}
              <div className="mb-8 dark:border-white/10 border-slate-300 border-b pb-8">
                <h3 className="font-display text-xl font-semibold dark:text-white text-slate-900">Solution</h3>
                <p className="mt-3 text-base leading-relaxed dark:text-slate-300 text-slate-700">{study.solution}</p>
              </div>

              {/* Results */}
              <div className="mb-8 dark:border-white/10 border-slate-300 border-b pb-8">
                <h3 className="font-display text-xl font-semibold dark:text-white text-slate-900">Results</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {study.results.map((result, i) => (
                    <div key={i} className="rounded-lg dark:bg-white/5 bg-slate-100 p-4 text-center">
                      <p className="font-display text-2xl font-bold dark:text-cyan-300 text-cyan-600">{result.metric}</p>
                      <p className="mt-1 text-sm dark:text-slate-400 text-slate-600">{result.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-8 dark:border-white/10 border-slate-300 border-b pb-8">
                <h3 className="font-display text-xl font-semibold dark:text-white text-slate-900">Tech Stack</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.techStack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges */}
              <div className="mb-8 dark:border-white/10 border-slate-300 border-b pb-8">
                <h3 className="font-display text-xl font-semibold dark:text-white text-slate-900">Challenges Solved</h3>
                <ul className="mt-4 space-y-2">
                  {study.challenges.map((challenge, i) => (
                    <li key={i} className="flex gap-3">
                      <FiCheck className="shrink-0 dark:text-cyan-300 text-cyan-600" />
                      <span className="dark:text-slate-300 text-slate-700">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Learnings */}
              <div>
                <h3 className="font-display text-xl font-semibold dark:text-white text-slate-900">Key Learnings</h3>
                <ul className="mt-4 space-y-2">
                  {study.learnings.map((learning, i) => (
                    <li key={i} className="flex gap-3">
                      <FiCheck className="shrink-0 dark:text-emerald-300 text-emerald-600" />
                      <span className="dark:text-slate-300 text-slate-700">{learning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyModal;
