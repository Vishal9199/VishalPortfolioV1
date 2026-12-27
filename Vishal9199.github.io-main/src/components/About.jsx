import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Workflow, AudioWaveform, Globe2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const ICONS = [Layers, Workflow, AudioWaveform];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
            marginBottom: '2.5rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="section-eyebrow" style={{ marginBottom: '0.85rem' }}>
              About Me
            </span>
            <h2 className="section-title" style={{ maxWidth: '540px' }}>
              Bridging enterprise needs with <span className="text-gradient">cloud &amp; AI precision.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.25 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', color: 'var(--text-muted)', fontSize: '1.02rem' }}
          >
            <p>
              I am a <strong style={{ color: 'var(--text-heading)' }}>Custom Software Engineering Analyst at Accenture</strong>{' '}
              and Oracle Cloud Specialist with 2+ years of enterprise experience across{' '}
              <strong style={{ color: 'var(--text-heading)' }}>OIC (Gen 3/2), VBCS, Oracle Redwood</strong>, and Fusion
              Applications (HCM, Finance, SCM, OTL, PPM).
            </p>
            <p>
              Previously at <strong style={{ color: 'var(--text-heading)' }}>4i Apps Cloud Solutions</strong>, I shipped
              mission-critical banking integrations, multi-thousand-employee self-service portals, and hardened PL/SQL
              (19c/21c) &amp; ORDS backends for global clients across the Middle East and Asia.
            </p>
            <p>
              Today I pair Oracle Cloud engineering with{' '}
              <strong style={{ color: 'var(--text-heading)' }}>Generative AI, MCP, RAG, and real-time voice agents</strong>{' '}
              — turning complex specs into validated, AI-ready engineering platforms and low-latency conversational systems.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', fontSize: '0.86rem', color: 'var(--accent)' }}>
              <Globe2 size={16} />
              <span className="mono">Bengaluru, India • Accenture &amp; ex-4i Apps • Oracle &amp; Google AI Certified</span>
            </div>
          </motion.div>
        </div>

        {/* 3 Pillar Bento Cards */}
        <div className="bento-3">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const color = item.accent === 'secondary' ? 'var(--accent-2)' : 'var(--accent)';
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                viewport={{ once: true, amount: 0.25 }}
                className="surface-card surface-card-interactive"
                style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: item.accent === 'secondary' ? 'rgba(56, 189, 248, 0.12)' : 'var(--accent-soft)',
                    color,
                    border: `1px solid ${item.accent === 'secondary' ? 'rgba(56, 189, 248, 0.28)' : 'var(--accent-border)'}`,
                  }}
                >
                  <Icon size={21} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
