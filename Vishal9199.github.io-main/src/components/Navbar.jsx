import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Sun, Moon, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = ({ theme, toggleTheme, onOpenPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('intro');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['intro', ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-inner" aria-label="Primary navigation">
        <a href="#intro" className="nav-brand">
          <span className="nav-brand-mark">{PROFILE.initials}</span>
          <span>
            Vishal Kumar Mahatha<span style={{ color: 'var(--text-muted)', fontWeight: 500 }}></span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="nav-links desktop-only">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${activeId === link.id ? 'active' : ''}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="nav-actions">
          <button
            type="button"
            onClick={onOpenPalette}
            className="cmd-trigger desktop-only"
            aria-label="Open command palette"
            title="Quick jump (Ctrl/Cmd + K)"
          >
            <Search size={13} />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            style={{ width: 36, height: 36, borderRadius: '999px' }}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-resume desktop-only"
          >
            <FileText size={14} />
            Resume
          </a>

          <button
            type="button"
            className="icon-btn mobile-only"
            style={{ width: 36, height: 36, borderRadius: '999px' }}
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mobile-menu-panel"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`nav-link ${activeId === link.id ? 'active' : ''}`}
                style={{ padding: '0.7rem 0.9rem', fontSize: '0.96rem' }}
              >
                {link.name}
              </a>
            ))}
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.5rem', paddingTop: '0.65rem', borderTop: '1px solid var(--border)' }}>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenPalette();
                }}
                className="btn-secondary"
                style={{ flex: 1, padding: '0.65rem 1rem', fontSize: '0.86rem' }}
              >
                <Search size={15} />
                Quick Jump
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="btn-primary"
                style={{ flex: 1, padding: '0.65rem 1rem', fontSize: '0.86rem' }}
              >
                <FileText size={15} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
