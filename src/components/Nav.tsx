import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, Search, X } from 'lucide-react';
import { navLinks, profile } from '../data/content';
import { SparkMark } from './ui';

type NavProps = {
  activeSection: string;
  onOpenPalette: () => void;
};

export function Nav({ activeSection, onOpenPalette }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent));
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#home" className="brand" aria-label="Shreyas Badiger — back to top">
            <span className="brand-mark">
              <SparkMark />
            </span>
            <span className="brand-name">
              shreyas<span className="brand-dot">.</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeSection === link.id ? 'is-active' : ''}`}
                aria-current={activeSection === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              aria-haspopup="dialog"
            >
              <Search size={15} aria-hidden="true" />
              <span className="cmd-label">Jump to…</span>
              <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
            </button>
            <a
              className="nav-resume"
              href={profile.resume}
              download="Shreyas_Badiger_Resume.pdf"
              aria-label="Download Shreyas Badiger's résumé as PDF"
            >
              <Download size={14} aria-hidden="true" />
              <span>Résumé</span>
            </a>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-top">
              <a href="#home" className="brand brand--dark" onClick={() => setMenuOpen(false)}>
                <span className="brand-mark brand-mark--lime">
                  <SparkMark />
                </span>
                <span className="brand-name">
                  shreyas<span className="brand-dot">.</span>
                </span>
              </a>
              <button
                ref={closeRef}
                type="button"
                className="mobile-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-nav" aria-label="Mobile">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`mobile-link ${activeSection === link.id ? 'is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="mobile-menu-footer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="mobile-contact">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <span>{profile.location}</span>
              </div>
              <a
                className="btn btn--lime mobile-resume"
                href={profile.resume}
                download="Shreyas_Badiger_Resume.pdf"
                onClick={() => setMenuOpen(false)}
              >
                <Download size={17} aria-hidden="true" /> Download résumé
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
