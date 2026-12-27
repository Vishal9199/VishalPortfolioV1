import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Trophy, MapPin, Calendar } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Foundation &amp; Recognition</span>
          <h2 className="section-title">
            Education &amp; <span className="text-gradient">Achievements.</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '1.5rem',
            alignItems: 'stretch',
          }}
        >
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true, amount: 0.2 }}
            className="surface-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.35rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{EDUCATION.institution}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--accent)', fontWeight: 600 }}>
                  {EDUCATION.degree}
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
              <div style={{ padding: '0.85rem 1rem', borderRadius: '12px', background: 'var(--bg-hover)', border: '1px solid var(--border)' }}>
                <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>
                  CGPA
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.15rem' }}>
                  {EDUCATION.cgpa}
                </div>
              </div>
              <div style={{ padding: '0.85rem 1rem', borderRadius: '12px', background: 'var(--bg-hover)', border: '1px solid var(--border)' }}>
                <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>
                  Specialization
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.2rem' }}>
                  {EDUCATION.specialization}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={14} style={{ color: 'var(--accent)' }} />
                {EDUCATION.period}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={14} style={{ color: 'var(--accent)' }} />
                {EDUCATION.location}
              </span>
            </div>

            <div>
              <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-subtle)', marginBottom: '0.6rem' }}>
                Relevant Coursework
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {EDUCATION.coursework.map((course) => (
                  <span key={course} className="chip">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Achievements Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="surface-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Trophy size={20} />
              </div>
              <h3 style={{ fontSize: '1.22rem', fontWeight: 700 }}>Achievements &amp; Leadership</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', flex: 1 }}>
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '1rem 1.1rem',
                    borderRadius: '14px',
                    background: 'var(--bg-hover)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    gap: '0.95rem',
                    alignItems: 'flex-start',
                  }}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '54px',
                        height: '40px',
                        borderRadius: '8px',
                        objectFit: 'cover',
                        flexShrink: 0,
                        border: '1px solid var(--border)',
                      }}
                    />
                  ) : (
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: 'var(--accent)',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                        borderRadius: '8px',
                        padding: '0.32rem 0.55rem',
                        flexShrink: 0,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.metric}
                    </span>
                  )}
                  <div>
                    <h4 style={{ fontSize: '0.96rem', fontWeight: 700, marginBottom: '0.2rem' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
