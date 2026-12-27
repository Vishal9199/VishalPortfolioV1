import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2, Github, Linkedin, Mail, FileText } from 'lucide-react';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import SEO from './components/SEO';
import Hero from './components/Hero';
import BrandCarousel from './components/BrandCarousel';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import ScrollUtils from './components/ScrollUtils';
import Loader from './components/Loader';
import CommandPalette from './components/CommandPalette';
import { PROFILE } from './data/portfolioData';

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Fallback ignored cleanly
      }
      showToast(label);
    },
    [showToast]
  );

  // Smooth scrolling via Lenis with proper RAF cleanup
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({ duration: 1.05 });
    let frameId;
    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  // Global Cmd/Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <AnimatePresence mode="wait">
          {loading && <Loader finishLoading={() => setLoading(false)} />}
        </AnimatePresence>

        <SEO />
        <ScrollUtils />
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main>
          <Hero theme={theme} />
          <BrandCarousel />
          <About />
          <Experience />
          <Projects
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
          />
          <Skills />
          <Certifications />
          <Education />
          <Contact onCopy={handleCopy} />
        </main>

        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '2.5rem 0 3rem',
            marginTop: '1rem',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-heading)', fontSize: '1rem' }}>
                {PROFILE.name}
              </p>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                &copy; {new Date().getFullYear()} • Oracle Cloud Consultant (OIC &amp; VBCS) &amp; AI Engineer
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href={`mailto:${PROFILE.email}`} className="icon-btn" aria-label="Email">
                <Mail size={17} />
              </a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Resume PDF">
                <FileText size={17} />
              </a>
            </div>
          </div>
        </footer>

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
          onSelectProject={(project) => setSelectedProject(project)}
          onCopy={handleCopy}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              className="toast-banner"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2 size={16} style={{ color: 'var(--accent)' }} />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
