import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const LEVEL_STYLES = {
  Expert: { color: 'var(--accent)', bg: 'var(--accent-soft)', border: 'var(--accent-border)' },
  Advanced: { color: 'var(--accent-2)', bg: 'rgba(56, 189, 248, 0.1)', border: 'rgba(56, 189, 248, 0.28)' },
  Intermediate: { color: 'var(--text-muted)', bg: 'var(--bg-hover)', border: 'var(--border)' },
};

const Skills = () => {
  const [activeId, setActiveId] = useState('all');

  const visibleCategories =
    activeId === 'all' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter((c) => c.id === activeId);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Capabilities</span>
          <h2 className="section-title">
            Technical <span className="text-gradient">Proficiency.</span>
          </h2>
          <p className="section-subtitle">
            Full-spectrum depth spanning Oracle Fusion Cloud, enterprise integration, Generative AI voice systems, and modern web engineering.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '2.25rem',
          }}
          role="tablist"
          aria-label="Filter skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeId === 'all'}
            onClick={() => setActiveId('all')}
            className="chip"
            style={{
              padding: '0.48rem 0.95rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              background: activeId === 'all' ? 'var(--accent)' : 'var(--bg-surface)',
              color: activeId === 'all' ? 'var(--accent-contrast)' : 'var(--text-muted)',
              borderColor: activeId === 'all' ? 'var(--accent)' : 'var(--border)',
            }}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(cat.id)}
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
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns:
              activeId === 'all'
                ? 'repeat(auto-fit, minmax(310px, 1fr))'
                : 'minmax(0, 680px)',
            justifyContent: 'center',
            gap: '1.25rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="surface-card"
                style={{ padding: '1.65rem' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    paddingBottom: '0.85rem',
                    marginBottom: '1.15rem',
                    borderBottom: '1px solid var(--border)',
                    gap: '0.75rem',
                  }}
                >
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{category.title}</h3>
                  <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {category.tagline}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {category.skills.map((skill) => {
                    const style = LEVEL_STYLES[skill.level] || LEVEL_STYLES.Intermediate;
                    return (
                      <div key={skill.name}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.75rem',
                            marginBottom: '0.35rem',
                          }}
                        >
                          <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-main)' }}>
                            {skill.name}
                          </span>
                          <span
                            className="mono"
                            style={{
                              fontSize: '0.66rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                              padding: '0.14rem 0.5rem',
                              borderRadius: '999px',
                              color: style.color,
                              background: style.bg,
                              border: `1px solid ${style.border}`,
                              flexShrink: 0,
                            }}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <div
                          style={{
                            height: '4px',
                            borderRadius: '99px',
                            background: 'var(--bg-hover)',
                            overflow: 'hidden',
                          }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.score}%` }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true }}
                            style={{
                              height: '100%',
                              borderRadius: '99px',
                              background:
                                skill.level === 'Expert'
                                  ? 'linear-gradient(90deg, var(--accent), var(--accent-2))'
                                  : skill.level === 'Advanced'
                                    ? 'var(--accent-2)'
                                    : 'var(--text-subtle)',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
