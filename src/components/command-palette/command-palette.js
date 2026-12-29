import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowRight, FiCommand, FiFolder, FiMoon, FiSearch, FiSun } from 'react-icons/fi';
import { navLinks } from '../home/home';
import { featuredProjects, projectsData } from '../../utils/data/projects-data';
import { useTheme } from '../../utils/ThemeContext';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');
const shortcutLabel = isMac ? '⌘ K' : 'Ctrl K';

const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const CommandPalette = () => {
  const { isDark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef(null);

  const close = () => {
    setOpen(false);
    setQuery('');
    setActive(0);
  };

  const items = useMemo(() => {
    const list = [
      ...navLinks.map((link) => ({
        key: `nav-${link.id}`,
        group: 'Go to',
        label: link.label,
        hint: 'Section',
        icon: FiArrowRight,
        run: () => scrollToSection(link.id),
      })),
      ...[...featuredProjects, ...projectsData].map((project) => ({
        key: `project-${project.id}`,
        group: 'Projects',
        label: project.name,
        hint: project.categories?.[0] || 'Featured',
        icon: FiFolder,
        run: () => scrollToSection('projects'),
      })),
      {
        key: 'toggle-theme',
        group: 'Preferences',
        label: isDark ? 'Switch to light mode' : 'Switch to dark mode',
        hint: 'Theme',
        icon: isDark ? FiSun : FiMoon,
        run: toggle,
      },
    ];
    const q = query.trim().toLowerCase();
    return q ? list.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q)) : list;
  }, [query, isDark, toggle]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active, items]);

  const run = (item) => {
    close();
    // let the overlay unmount first so smooth scrolling isn't blocked by the scroll lock
    setTimeout(item.run, 50);
  };

  const onInputKey = (event) => {
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, items.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter' && items[active]) {
      event.preventDefault();
      run(items[active]);
    }
  };

  let lastGroup = null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="card fixed bottom-6 right-6 z-40 hidden items-center gap-2 !rounded-lg px-3 py-1.5 font-mono text-xs text-slate-400 transition hover:text-white lg:flex"
      >
        {isMac ? (
          <>
            <FiCommand aria-hidden="true" /> K
          </>
        ) : (
          'Ctrl K'
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-2xl shadow-black/60"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <FiSearch className="text-slate-400" aria-hidden="true" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Search sections, projects, actions…"
                  aria-label="Search"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />
                <kbd className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">esc</kbd>
              </div>

              <ul ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                {items.length === 0 && <li className="px-4 py-8 text-center text-sm text-slate-400">No results for “{query}”</li>}
                {items.map((item, index) => {
                  const showGroup = item.group !== lastGroup;
                  lastGroup = item.group;
                  const Icon = item.icon;
                  const isActive = index === active;
                  return (
                    <React.Fragment key={item.key}>
                      {showGroup && (
                        <li role="presentation" className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                          {item.group}
                        </li>
                      )}
                      <li role="option" aria-selected={isActive} data-active={isActive}>
                        <button
                          type="button"
                          onClick={() => run(item)}
                          onMouseMove={() => setActive(index)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isActive ? 'bg-violet-500/15 text-white' : 'text-slate-300'
                          }`}
                        >
                          <Icon className={isActive ? 'text-violet-300' : 'text-slate-500'} aria-hidden="true" />
                          <span className="flex-1 truncate text-sm">{item.label}</span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{item.hint}</span>
                        </button>
                      </li>
                    </React.Fragment>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-mono text-[10px] text-slate-500">
                <span>↑↓ navigate · ↵ select</span>
                <span>{shortcutLabel} to toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
