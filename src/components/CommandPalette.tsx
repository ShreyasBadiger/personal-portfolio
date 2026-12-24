import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  BarChart3,
  Briefcase,
  Copy,
  CornerDownLeft,
  FileText,
  Home,
  Layers,
  Linkedin,
  Mail,
  Search,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { profile } from '../data/content';
import { copyText, scrollToSection, triggerResumeDownload } from '../lib/utils';

type Command = {
  id: string;
  group: 'Navigate' | 'Actions';
  label: string;
  hint: string;
  icon: LucideIcon;
  keywords: string;
  perform: () => void | Promise<void>;
};

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  notify: (message: string) => void;
};

export function CommandPalette({ open, onClose, notify }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const runAfterClose = (action: () => void) => {
    onClose();
    window.setTimeout(action, 80);
  };

  const commands = useMemo<Command[]>(
    () => [
      {
        id: 'home',
        group: 'Navigate',
        label: 'Overview',
        hint: 'Back to the top',
        icon: Home,
        keywords: 'home hero start shreyas',
        perform: () => runAfterClose(() => scrollToSection('home')),
      },
      {
        id: 'impact',
        group: 'Navigate',
        label: 'Measured impact',
        hint: 'Production metrics and results',
        icon: BarChart3,
        keywords: 'metrics cost cache guardrails numbers results',
        perform: () => runAfterClose(() => scrollToSection('impact')),
      },
      {
        id: 'work',
        group: 'Navigate',
        label: 'Flagship project — ITSM AI Agents Suite',
        hint: 'Open the interactive agent console',
        icon: Layers,
        keywords: 'work project agent console servicenow demo simulation rag',
        perform: () => runAfterClose(() => scrollToSection('work')),
      },
      {
        id: 'experience',
        group: 'Navigate',
        label: 'Experience & credentials',
        hint: 'Harman, education, AWS certifications',
        icon: Briefcase,
        keywords: 'job harman wipro education college aws certification',
        perform: () => runAfterClose(() => scrollToSection('experience')),
      },
      {
        id: 'skills',
        group: 'Navigate',
        label: 'Toolkit',
        hint: 'Skills and technologies',
        icon: Wrench,
        keywords: 'skills stack python langchain langfuse chromadb redis',
        perform: () => runAfterClose(() => scrollToSection('skills')),
      },
      {
        id: 'contact',
        group: 'Navigate',
        label: 'Contact',
        hint: 'Let’s make it ship',
        icon: Mail,
        keywords: 'email phone linkedin hire connect talk',
        perform: () => runAfterClose(() => scrollToSection('contact')),
      },
      {
        id: 'resume',
        group: 'Actions',
        label: 'Download résumé',
        hint: 'One-page PDF',
        icon: FileText,
        keywords: 'cv pdf resume download',
        perform: () => {
          onClose();
          triggerResumeDownload(profile.resume);
          notify('Downloading résumé…');
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: Copy,
        keywords: 'copy mail contact clipboard',
        perform: async () => {
          onClose();
          const ok = await copyText(profile.email);
          notify(ok ? 'Email copied to clipboard' : 'Couldn’t copy the email address');
        },
      },
      {
        id: 'linkedin',
        group: 'Actions',
        label: 'Open LinkedIn',
        hint: 'linkedin.com/in/shreyas-badiger',
        icon: Linkedin,
        keywords: 'social profile connect network',
        perform: () => {
          onClose();
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'mail',
        group: 'Actions',
        label: 'Email Shreyas',
        hint: 'Open your mail app',
        icon: Mail,
        keywords: 'send message mailto contact',
        perform: () => {
          onClose();
          window.location.href = `mailto:${profile.email}`;
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [notify, onClose],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint} ${command.keywords} ${command.group}`
        .toLowerCase()
        .includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, filtered.length]);

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  const execute = (command: Command) => {
    void command.perform();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filtered.length) setActiveIndex((index) => (index + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filtered.length) setActiveIndex((index) => (index - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = filtered[safeIndex];
      if (command) execute(command);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleKeyDown}
          >
            <div className="palette-search">
              <Search size={19} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sections, actions…"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-listbox"
                aria-activedescendant={filtered[safeIndex] ? `palette-option-${filtered[safeIndex].id}` : undefined}
                aria-autocomplete="list"
                aria-label="Search commands"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="button" className="palette-esc" onClick={onClose} aria-label="Close command palette">
                esc
              </button>
            </div>

            <div className="palette-list" ref={listRef} id="palette-listbox" role="listbox" aria-label="Commands">
              {filtered.length === 0 && (
                <div className="palette-empty">
                  <strong>No matches for “{query}”</strong>
                  <span>Try “work”, “résumé”, “LinkedIn” or “email”.</span>
                </div>
              )}
              {filtered.map((command, index) => {
                const Icon = command.icon;
                const showGroup = index === 0 || filtered[index - 1].group !== command.group;
                const isActive = index === safeIndex;
                return (
                  <div key={command.id}>
                    {showGroup && <div className="palette-group">{command.group}</div>}
                    <div
                      id={`palette-option-${command.id}`}
                      data-index={index}
                      role="option"
                      aria-selected={isActive}
                      className={`palette-item ${isActive ? 'is-active' : ''}`}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => execute(command)}
                    >
                      <span className="palette-item-icon">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="palette-item-copy">
                        <strong>{command.label}</strong>
                        <span>{command.hint}</span>
                      </span>
                      {isActive && <CornerDownLeft size={15} className="palette-enter" aria-hidden="true" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="palette-footer" aria-hidden="true">
              <span>
                <kbd>
                  <ArrowUp size={11} />
                </kbd>
                <kbd>
                  <ArrowUp size={11} style={{ transform: 'rotate(180deg)' }} />
                </kbd>
                navigate
              </span>
              <span>
                <kbd>↵</kbd> select
              </span>
              <span>
                <kbd>esc</kbd> close
              </span>
              <span className="palette-footer-brand">shreyas.</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
