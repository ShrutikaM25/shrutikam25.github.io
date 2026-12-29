import React, { useEffect, useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCommand, FiArrowRight, FiArrowLeft, FiFolder } from 'react-icons/fi';
import { navLinks } from '../home/home';
import { projectsData, featuredProjects } from '../../utils/data/projects-data';

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const commands = useMemo(
    () => {
      const allProjects = [...featuredProjects, ...projectsData];
      return [
      {
        section: 'Navigate',
        items: navLinks.map((link) => ({
          id: link.id,
          name: link.label,
          type: 'section',
          perform: () => {
            const el = document.getElementById(link.id);
            el?.scrollIntoView({ behavior: 'smooth' });
            setOpen(false);
          },
        })),
      },
      {
        section: 'Projects',
        items: allProjects.map((project) => ({
          id: project.id,
          name: project.name,
          type: 'project',
          category: project.categories?.[0] || 'Project',
          perform: () => {
            const el = document.getElementById('projects');
            el?.scrollIntoView({ behavior: 'smooth' });
            setOpen(false);
          },
        })),
      },
      ];
    },
    []
  );

  const filtered = useMemo(() => {
    if (!search) return commands;
    return commands
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())),
      }))
      .filter((section) => section.items.length > 0);
  }, [search, commands]);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-x-4 top-[20%] z-[71] mx-auto max-w-2xl rounded-2xl dark:bg-ink-900 bg-white dark:border-white/10 border-slate-300 border shadow-2xl"
            >
              <div className="border-b dark:border-white/10 border-slate-200 p-4">
                <div className="flex items-center gap-3 dark:text-slate-400 text-slate-600">
                  <FiCommand className="text-lg" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search sections or projects..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-transparent outline-none dark:text-white text-slate-900 placeholder-current"
                  />
                </div>
              </div>

              <div className="max-h-[400px] overflow-y-auto">
                {filtered.length === 0 ? (
                  <div className="p-8 text-center dark:text-slate-400 text-slate-600">
                    <p>No results found for "{search}"</p>
                  </div>
                ) : (
                  filtered.map((section) => (
                    <div key={section.section} className="dark:border-white/10 border-slate-200 border-b last:border-b-0">
                      <div className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider dark:text-slate-500 text-slate-600">
                        {section.section}
                      </div>
                      {section.items.map((item) => (
                        <button
                          key={item.id}
                          onClick={item.perform}
                          className="w-full px-4 py-3 text-left transition dark:hover:bg-white/10 hover:bg-slate-100 flex items-center justify-between group"
                        >
                          <div className="flex items-center gap-3">
                            {item.type === 'section' ? <FiArrowRight className="text-slate-400" /> : <FiFolder className="text-slate-400" />}
                            <div>
                              <p className="dark:text-white text-slate-900 text-sm font-medium">{item.name}</p>
                              {item.category && (
                                <p className="text-xs dark:text-slate-500 text-slate-600 mt-0.5">{item.category}</p>
                              )}
                            </div>
                          </div>
                          <FiArrowLeft className="text-slate-300 dark:group-hover:text-slate-100 text-slate-700" />
                        </button>
                      ))}
                    </div>
                  ))
                )}
              </div>

              <div className="border-t dark:border-white/10 border-slate-200 px-4 py-2 text-xs dark:text-slate-500 text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Press <kbd className="inline-block rounded bg-slate-200 dark:bg-white/10 px-2 py-1">ESC</kbd> to close</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Keyboard shortcut hint in footer */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 hidden rounded-lg dark:border-white/10 dark:bg-white/5 border-slate-300 bg-slate-100 px-3 py-1.5 font-mono text-xs dark:text-slate-400 text-slate-600 dark:hover:bg-white/10 hover:bg-slate-200 transition lg:flex items-center gap-2"
      >
        <FiCommand /> K
      </button>
    </>
  );
};

export default CommandPalette;
