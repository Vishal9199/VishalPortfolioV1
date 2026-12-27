import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BadgeCheck, Eye, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const Certifications = () => {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && previewCert) setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-eyebrow">Verified Credentials</span>
          <h2 className="section-title">
            Certifications &amp; <span className="text-gradient">Badges.</span>
          </h2>
          <p className="section-subtitle">
            Continuously certified across Oracle Fusion Cloud, OCI Integration, Generative AI, Voice Agents, and Google Cloud.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              viewport={{ once: true, amount: 0.2 }}
              className="surface-card surface-card-interactive"
              style={{
                padding: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.8rem',
                height: '100%',
                borderColor: cert.featured ? 'var(--accent-border)' : 'var(--border)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: cert.featured ? 'var(--accent-soft)' : 'var(--bg-hover)',
                    color: cert.featured ? 'var(--accent)' : 'var(--accent-2)',
                    border: `1px solid ${cert.featured ? 'var(--accent-border)' : 'var(--border)'}`,
                    flexShrink: 0,
                  }}
                >
                  {cert.featured ? <BadgeCheck size={20} /> : <Award size={19} />}
                </div>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-subtle)' }}>
                  {cert.date}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '0.98rem', fontWeight: 700, lineHeight: 1.32, marginBottom: '0.3rem' }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent)' }}>
                  {cert.issuer}
                </p>
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.55, flex: 1 }}>
                {cert.highlight}
              </p>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '0.7rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span className="chip" style={{ fontSize: '0.68rem', padding: '0.18rem 0.55rem' }}>
                  {cert.category}
                </span>
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.32rem',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--accent)',
                    }}
                  >
                    <Eye size={14} /> View
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Image Lightbox */}
      <AnimatePresence>
        {previewCert && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 4200,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewCert(null)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(2, 6, 14, 0.85)', backdropFilter: 'blur(10px)' }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              style={{
                position: 'relative',
                maxWidth: '860px',
                width: '100%',
                background: 'var(--bg-surface-solid)',
                border: '1px solid var(--border-strong)',
                borderRadius: '20px',
                padding: '1.25rem',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.9rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{previewCert.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {previewCert.issuer} • {previewCert.date}
                    {previewCert.credentialId ? ` • ID: ${previewCert.credentialId}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="icon-btn"
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>
              <div style={{ borderRadius: '12px', overflow: 'hidden', background: '#ffffff', border: '1px solid var(--border)' }}>
                <img
                  src={previewCert.image}
                  alt={previewCert.title}
                  style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain' }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
