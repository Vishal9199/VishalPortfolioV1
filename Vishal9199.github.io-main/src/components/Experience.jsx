import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="section" ref={containerRef}>
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Career Track</span>
          <h2 className="section-title">
            Professional <span className="text-gradient">Journey.</span>
          </h2>
          <p className="section-subtitle">
            Building mission-critical enterprise cloud systems, resilient APIs, and applied AI workflows.
          </p>
        </div>

        <div style={{ position: 'relative', maxWidth: '940px', margin: '0 auto', paddingLeft: '2.25rem' }}>
          {/* Vertical track line */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '11px',
              top: '12px',
              bottom: '12px',
              width: '2px',
              background: 'var(--border)',
              borderRadius: '99px',
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                scaleY,
                width: '100%',
                height: '100%',
                transformOrigin: 'top',
                background: 'linear-gradient(180deg, var(--accent), var(--accent-2))',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {EXPERIENCES.map((exp, index) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                style={{ position: 'relative' }}
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-2.25rem',
                    top: '2rem',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: exp.isCurrent ? 'var(--accent)' : 'var(--bg-surface-solid)',
                    border: `2px solid ${exp.isCurrent ? 'var(--accent)' : 'var(--border-strong)'}`,
                    boxShadow: exp.isCurrent ? '0 0 0 6px var(--accent-soft)' : 'none',
                    zIndex: 2,
                  }}
                />

                <div
                  className="surface-card surface-card-interactive"
                  style={{
                    padding: '1.85rem',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {exp.isCurrent && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '220px',
                        height: '160px',
                        background: 'radial-gradient(circle at top right, var(--accent-soft), transparent 70%)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '14px',
                          background: exp.logoBg,
                          border: '1px solid var(--border)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: exp.logo ? '0.45rem' : 0,
                          flexShrink: 0,
                          overflow: 'hidden',
                        }}
                      >
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '2.1rem',
                              fontWeight: 700,
                              lineHeight: 1,
                              color: exp.logoColor || 'var(--accent)',
                              transform: 'translateY(-1px)',
                            }}
                          >
                            {exp.logoText || exp.company.charAt(0)}
                          </span>
                        )}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                          <h3 style={{ fontSize: '1.22rem', fontWeight: 700 }}>{exp.role}</h3>
                          {exp.isCurrent && (
                            <span className="chip chip-accent" style={{ fontSize: '0.68rem', padding: '0.18rem 0.55rem' }}>
                              Current
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--accent)', marginTop: '0.15rem' }}>
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '0.25rem',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '999px',
                          background: 'var(--bg-hover)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-heading)',
                          fontWeight: 500,
                        }}
                      >
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem' }}>
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                    {exp.summary}
                  </p>

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.25rem' }}>
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          gap: '0.65rem',
                          fontSize: '0.92rem',
                          color: 'var(--text-main)',
                          lineHeight: 1.58,
                        }}
                      >
                        <span style={{ color: 'var(--accent)', fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>
                          ▸
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {exp.tools.map((tool) => (
                      <span key={tool} className="chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
