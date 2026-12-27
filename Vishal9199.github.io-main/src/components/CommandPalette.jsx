import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  FileDown,
  Copy,
  Sun,
  Moon,
  Mail,
  Briefcase,
  Award,
  Sparkles,
  Code2,
  GraduationCap,
  User,
  Phone,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const CommandPalette = ({ isOpen, onClose, theme, toggleTheme, onSelectProject, onCopy }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const actions = useMemo(() => {
    const jumpTo = (id) => () => {
      onClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const navItems = [
      { id: 'nav-about', group: 'Navigate', label: 'About & Focus', icon: User, run: jumpTo('about') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience Timeline', icon: Briefcase, run: jumpTo('experience') },
      { id: 'nav-proj', group: 'Navigate', label: 'Selected Projects', icon: Sparkles, run: jumpTo('projects') },
      { id: 'nav-skills', group: 'Navigate', label: 'Technical Proficiency', icon: Code2, run: jumpTo('skills') },
      { id: 'nav-certs', group: 'Navigate', label: 'Certifications & Badges', icon: Award, run: jumpTo('certifications') },
      { id: 'nav-edu', group: 'Navigate', label: 'Education & Achievements', icon: GraduationCap, run: jumpTo('education') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Inquiry', icon: Mail, run: jumpTo('contact') },
    ];

    const quickActions = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Latest Resume (PDF)',
        icon: FileDown,
        run: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email — ${PROFILE.email}`,
        icon: Copy,
        run: () => {
          onCopy(PROFILE.email, 'Email copied to clipboard');
          onClose();
        },
      },
      {
        id: 'act-phone',
        group: 'Actions',
        label: `Copy Phone — ${PROFILE.phone}`,
        icon: Phone,
        run: () => {
          onCopy(PROFILE.phone, 'Phone number copied');
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: p.title,
      meta: p.category,
      icon: Sparkles,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    return [...navItems, ...quickActions, ...projectItems];
  }, [theme, toggleTheme, onClose, onSelectProject, onCopy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.meta && a.meta.toLowerCase().includes(q))
    );
  }, [query, actions]);

  const groups = useMemo(() => {
    const map = {};
    filtered.forEach((item) => {
      if (!map[item.group]) map[item.group] = [];
      map[item.group].push(item);
    });
    return Object.entries(map);
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 4000,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '12vh 1rem 2rem',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(2, 6, 14, 0.72)',
              backdropFilter: 'blur(8px)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '580px',
              background: 'var(--bg-surface-solid)',
              border: '1px solid var(--border-strong)',
              borderRadius: '20px',
              boxShadow: 'var(--shadow-lg)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 1.15rem',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <Search size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-heading)',
                  fontSize: '0.96rem',
                  fontFamily: 'inherit',
                }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close palette"
                style={{ color: 'var(--text-muted)', padding: '0.2rem', display: 'flex' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ maxHeight: '55vh', overflowY: 'auto', padding: '0.6rem' }}>
              {groups.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  No matching commands for “{query}”.
                </div>
              ) : (
                groups.map(([groupName, items]) => (
                  <div key={groupName} style={{ marginBottom: '0.5rem' }}>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.68rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: 'var(--text-subtle)',
                        padding: '0.5rem 0.75rem 0.3rem',
                      }}
                    >
                      {groupName}
                    </div>
                    {items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.run}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.65rem 0.75rem',
                            borderRadius: '12px',
                            textAlign: 'left',
                            color: 'var(--text-main)',
                            transition: 'background 0.16s ease, color 0.16s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'var(--accent-soft)';
                            e.currentTarget.style.color = 'var(--text-heading)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'var(--text-main)';
                          }}
                        >
                          <Icon size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                          <span style={{ flex: 1, fontSize: '0.92rem', fontWeight: 500 }}>{item.label}</span>
                          {item.meta && (
                            <span className="chip" style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>
                              {item.meta}
                            </span>
                          )}
                          <ArrowRight size={14} style={{ color: 'var(--text-subtle)' }} />
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div
              className="mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.65rem 1.15rem',
                borderTop: '1px solid var(--border)',
                fontSize: '0.7rem',
                color: 'var(--text-subtle)',
              }}
            >
              <span>Tip: Press ⌘K / Ctrl+K anytime</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
