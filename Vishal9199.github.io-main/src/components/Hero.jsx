import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import Scene3D from './canvas/Scene3D';
import { PROFILE, HERO_METRICS } from '../data/portfolioData';

const Hero = ({ theme }) => {
  return (
    <section
      id="intro"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        padding: '7.5rem 0 3.5rem',
        overflow: 'hidden',
      }}
    >
      <div className="hero-grid-bg" />
      <Scene3D theme={theme} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-layout">
          {/* Left Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.42rem 0.9rem',
                borderRadius: '999px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                marginBottom: '1.5rem',
                fontSize: '0.8rem',
                color: 'var(--text-main)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span className="status-dot" />
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mono"
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                fontWeight: 600,
                marginBottom: '0.9rem',
              }}
            >
              {PROFILE.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              style={{
                fontSize: 'clamp(2.6rem, 6.2vw, 4.75rem)',
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1.02,
                marginBottom: '1.35rem',
              }}
            >
              {PROFILE.heroHeadlineTop} <br />
              <span className="text-gradient">{PROFILE.heroHeadlineGradient}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-muted)',
                maxWidth: '580px',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              {PROFILE.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}
            >
              <a href="#projects" className="btn-primary">
                Explore Case Studies
                <ArrowRight size={17} />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <FileDown size={17} />
                Download CV
              </a>

              <div style={{ display: 'flex', gap: '0.55rem', marginLeft: '0.2rem' }}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label="GitHub profile"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </motion.div>

            {/* Quick trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem 1.25rem',
                marginTop: '1.9rem',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={14} style={{ color: 'var(--accent)' }} />
                Oracle Redwood 2025 Certified
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={14} style={{ color: 'var(--accent)' }} />
                OCI 2025 Integration Pro
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={14} style={{ color: 'var(--accent)' }} />
                AI Voice Agents (2026)
              </span>
            </motion.div>
          </div>

          {/* Right Column: Executive Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card"
            style={{
              padding: '1.5rem',
              position: 'relative',
              overflow: 'hidden',
              maxWidth: '420px',
              width: '100%',
              marginInline: 'auto',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-60px',
                right: '-60px',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '2px solid var(--accent-border)',
                  background: '#ffffff',
                  flexShrink: 0,
                }}
              >
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.2rem' }}>{PROFILE.name}</h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
                  Solution Architect &amp; Dev
                </p>
                <p
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    marginTop: '0.2rem',
                  }}
                >
                  <MapPin size={12} />
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '14px',
                background: 'var(--bg-hover)',
                border: '1px solid var(--border)',
                marginBottom: '1.15rem',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.68rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--text-subtle)',
                  marginBottom: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <Building2 size={12} />
                Current Role
              </div>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                {PROFILE.currentRole}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {PROFILE.currentCompany} • Jun 2026 – Present
              </p>
            </div>

            <div style={{ marginBottom: '1.15rem' }}>
              <div
                className="mono"
                style={{
                  fontSize: '0.68rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--text-subtle)',
                  marginBottom: '0.6rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <Sparkles size={12} />
                Primary Stack
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {['OIC Gen 3/2', 'VBCS', 'Redwood', 'MCP', 'RAG & Agents', 'Pipecat AI', 'ORDS', 'PL/SQL', 'React'].map(
                  (item) => (
                    <span key={item} className="chip" style={{ fontSize: '0.72rem' }}>
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '0.95rem',
                borderTop: '1px solid var(--border)',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
              }}
            >
              <span className="mono">VIT Chennai • B.Tech CSE</span>
              <span className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                8.01 CGPA
              </span>
            </div>
          </motion.div>
        </div>

        {/* Hero Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="surface-card"
          style={{
            marginTop: '3.25rem',
            padding: '1.35rem 1.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {HERO_METRICS.map((m, i) => (
            <div
              key={m.label}
              style={{
                paddingLeft: i === 0 ? 0 : '0.75rem',
                borderLeft: i === 0 ? 'none' : '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: 'var(--text-heading)',
                }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent)', marginTop: '0.2rem' }}>
                {m.label}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                {m.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
