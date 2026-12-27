import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  X,
  Lock,
  Layers,
  CheckCircle2,
  AudioWaveform,
  Building2,
  Calendar,
  UserCheck,
} from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';

const VoiceAgentVisual = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: 'radial-gradient(circle at 30% 35%, rgba(16, 245, 160, 0.22), transparent 55%), radial-gradient(circle at 75% 70%, rgba(56, 189, 248, 0.22), transparent 55%), #07101c',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      padding: '1.5rem',
      color: '#f8fafc',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', height: '48px' }}>
      {[18, 32, 46, 28, 42, 22, 48, 30, 38, 20, 34, 24].map((h, i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [0.55, 1.05, 0.65] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.09, ease: 'easeInOut' }}
          style={{
            width: '5px',
            height: `${h}px`,
            borderRadius: '99px',
            background: i % 2 === 0 ? '#10f5a0' : '#38bdf8',
            transformOrigin: 'center',
            opacity: 0.9,
          }}
        />
      ))}
    </div>
    <div
      className="mono"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.45rem',
        fontSize: '0.72rem',
        letterSpacing: '0.08em',
        color: '#dbe3ef',
        background: 'rgba(255,255,255,0.06)',
        padding: '0.35rem 0.75rem',
        borderRadius: '999px',
        border: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      <AudioWaveform size={13} color="#10f5a0" />
      PIPECAT • GEMINI LIVE • STT→LLM→TTS
    </div>
  </div>
);

const PmisVisual = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #0b1628 0%, #12253e 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '1.5rem',
      gap: '0.75rem',
      color: '#f8fafc',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.72rem', color: '#38bdf8' }} className="mono">
      <Layers size={14} />
      <span>ENTERPRISE PMIS ARCHITECTURE</span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.45rem' }}>
      {['5-Year Plan', 'Service Spec', 'Charter', 'PDD Assign', 'Costing Sync', 'Maintenance'].map((node) => (
        <div
          key={node}
          style={{
            padding: '0.48rem 0.55rem',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            fontSize: '0.7rem',
            fontWeight: 600,
            textAlign: 'center',
            color: '#e2e8f0',
          }}
        >
          {node}
        </div>
      ))}
    </div>
  </div>
);

const McpPlatformVisual = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background:
        'radial-gradient(circle at 20% 25%, rgba(161, 0, 255, 0.28), transparent 55%), radial-gradient(circle at 82% 75%, rgba(16, 245, 160, 0.18), transparent 55%), #0c0818',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '1.45rem',
      gap: '0.8rem',
      color: '#f8fafc',
    }}
  >
    <div
      className="mono"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', color: '#d8b4fe' }}
    >
      <span>&gt; ACCENTURE • MCP + SSOT</span>
      <span style={{ color: '#10f5a0' }}>4 GATES PASS</span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.45rem' }}>
      {[
        { label: '01 • Structural Gate', tag: 'SCHEMA' },
        { label: '02 • Content Gate', tag: 'INDEX' },
        { label: '03 • Agent Gate', tag: 'MCP' },
        { label: '04 • Security Gate', tag: 'AUDIT' },
      ].map((g) => (
        <div
          key={g.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.48rem 0.6rem',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(192, 132, 252, 0.3)',
            fontSize: '0.68rem',
            fontWeight: 600,
          }}
        >
          <span>{g.label}</span>
          <span className="mono" style={{ color: '#10f5a0', fontSize: '0.62rem' }}>
            {g.tag}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const ProjectMedia = ({ project }) => {
  if (project.visualType === 'mcp-platform') return <McpPlatformVisual />;
  if (project.visualType === 'voice-agent') return <VoiceAgentVisual />;
  if (project.visualType === 'pmis') return <PmisVisual />;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: project.imageBg || 'var(--bg-hover)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <img
        src={project.image}
        alt={project.title}
        style={{
          width: '100%',
          height: '100%',
          objectFit: project.imageFit || 'contain',
          objectPosition: project.imagePosition || 'center',
          padding: project.imageFit === 'cover' ? 0 : '1.5rem',
        }}
      />
    </div>
  );
};

const Projects = ({ selectedProject, setSelectedProject }) => {
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && selectedProject) setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, setSelectedProject]);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '0.75rem' }}>
              Selected Work
            </span>
            <h2 className="section-title">
              Enterprise &amp; AI <span className="text-gradient">Case Studies.</span>
            </h2>
            <p className="section-subtitle" style={{ marginTop: '0.5rem' }}>
              Production Oracle Fusion implementations, real-time voice AI engineering, and full-stack builds.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }} role="tablist" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className="chip"
                  style={{
                    padding: '0.48rem 0.95rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: active ? 'var(--accent)' : 'var(--bg-surface)',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-muted)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="surface-card surface-card-interactive project-card"
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                {/* Media */}
                <div
                  className="project-card-media"
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 9',
                    overflow: 'hidden',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <ProjectMedia project={project} />

                  <div
                    style={{
                      position: 'absolute',
                      top: '0.85rem',
                      left: '0.85rem',
                      display: 'flex',
                      gap: '0.4rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        padding: '0.26rem 0.65rem',
                        borderRadius: '999px',
                        background: 'rgba(7, 9, 14, 0.78)',
                        color: '#10f5a0',
                        border: '1px solid rgba(16, 245, 160, 0.35)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {project.category}
                    </span>
                    {project.isEnterprise && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 500,
                          padding: '0.26rem 0.6rem',
                          borderRadius: '999px',
                          background: 'rgba(7, 9, 14, 0.72)',
                          color: '#e2e8f0',
                          border: '1px solid rgba(255,255,255,0.18)',
                          backdropFilter: 'blur(8px)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        <Lock size={10} /> Enterprise
                      </span>
                    )}
                  </div>

                  <span
                    className="mono"
                    style={{
                      position: 'absolute',
                      bottom: '0.85rem',
                      right: '0.85rem',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.28rem 0.7rem',
                      borderRadius: '999px',
                      background: 'rgba(7, 9, 14, 0.82)',
                      color: '#f8fafc',
                      border: '1px solid rgba(255,255,255,0.18)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {project.impactHeadline}
                  </span>
                </div>

                {/* Body */}
                <div style={{ padding: '1.5rem 1.65rem 1.65rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    className="mono"
                    style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', marginBottom: '0.45rem' }}
                  >
                    {project.subtitle} • {project.year}
                  </div>
                  <h3 style={{ fontSize: '1.28rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.15rem' }}>
                    {project.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginBottom: '1.25rem' }}>
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="chip" style={{ fontSize: '0.72rem' }}>
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="chip" style={{ fontSize: '0.72rem' }}>
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: '0.9rem',
                      borderTop: '1px solid var(--border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      color: 'var(--accent)',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                    }}
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Rich Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 3500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(2, 6, 14, 0.78)',
                backdropFilter: 'blur(10px)',
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '760px',
                maxHeight: '90vh',
                overflowY: 'auto',
                background: 'var(--bg-surface-solid)',
                border: '1px solid var(--border-strong)',
                borderRadius: '24px',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {/* Modal top visual */}
              <div style={{ position: 'relative', height: '210px', borderBottom: '1px solid var(--border)', overflow: 'hidden' }}>
                <ProjectMedia project={selectedProject} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'rgba(7, 9, 14, 0.78)',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className="chip chip-accent">{selectedProject.category}</span>
                  {selectedProject.isEnterprise && (
                    <span className="chip">
                      <Lock size={12} /> NDA / Enterprise Source
                    </span>
                  )}
                </div>

                <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, marginBottom: '0.4rem' }}>
                  {selectedProject.title}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.25rem' }}>
                  {selectedProject.subtitle}
                </p>

                {/* Metadata row */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.75rem 1.75rem',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                    paddingBottom: '1.25rem',
                    marginBottom: '1.5rem',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Building2 size={14} style={{ color: 'var(--accent)' }} />
                    {selectedProject.client}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <UserCheck size={14} style={{ color: 'var(--accent)' }} />
                    {selectedProject.role}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Calendar size={14} style={{ color: 'var(--accent)' }} />
                    {selectedProject.year}
                  </span>
                </div>

                {/* Impact KPI strip */}
                {selectedProject.impactMetrics && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                      gap: '0.85rem',
                      marginBottom: '1.65rem',
                    }}
                  >
                    {selectedProject.impactMetrics.map((m) => (
                      <div
                        key={m.label}
                        style={{
                          padding: '0.9rem 1rem',
                          borderRadius: '14px',
                          background: 'var(--accent-soft)',
                          border: '1px solid var(--accent-border)',
                        }}
                      >
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: 'var(--accent)' }}>
                          {m.value}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-main)', marginTop: '0.1rem' }}>
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ marginBottom: '1.4rem' }}>
                  <h4 className="mono" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent)', marginBottom: '0.5rem' }}>
                    Overview &amp; Outcome
                  </h4>
                  <p style={{ color: 'var(--text-main)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    {selectedProject.impact}
                  </p>
                </div>

                {selectedProject.modules && selectedProject.modules.length > 0 && (
                  <div style={{ marginBottom: '1.4rem' }}>
                    <h4 className="mono" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent)', marginBottom: '0.65rem' }}>
                      Key Modules Delivered
                    </h4>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                        gap: '0.55rem',
                      }}
                    >
                      {selectedProject.modules.map((mod) => (
                        <div
                          key={mod}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            padding: '0.6rem 0.75rem',
                            borderRadius: '10px',
                            background: 'var(--bg-hover)',
                            border: '1px solid var(--border)',
                            fontSize: '0.84rem',
                            color: 'var(--text-main)',
                          }}
                        >
                          <CheckCircle2 size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px' }} />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 className="mono" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent)', marginBottom: '0.5rem' }}>
                    Technical Architecture
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {selectedProject.technicalBreakdown}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem', marginBottom: '1.75rem' }}>
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Smart Actions */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  {selectedProject.github && (
                    <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn-secondary">
                      <Github size={16} />
                      View Source Code
                    </a>
                  )}
                  {selectedProject.link && selectedProject.link !== selectedProject.github && (
                    <a href={selectedProject.link} target="_blank" rel="noreferrer" className="btn-primary">
                      <ExternalLink size={16} />
                      Open Live Project
                    </a>
                  )}
                  {selectedProject.isEnterprise && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.84rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Lock size={14} style={{ color: 'var(--accent)' }} />
                      Production client source code is confidential. Architecture walkthrough available on request.
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="btn-secondary"
                    style={{ marginLeft: 'auto' }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
