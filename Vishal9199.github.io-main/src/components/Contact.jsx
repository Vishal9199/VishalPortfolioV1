import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Send, Github, Linkedin, FileDown, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Contact = ({ onCopy }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, label, field) => {
    onCopy(text, label);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Vishal,\n\n${formData.message.trim()}\n\n—\n${formData.name.trim()}\n${formData.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onCopy(PROFILE.email, 'Opening email client — address copied as backup');
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div
          className="surface-card"
          style={{
            padding: 'clamp(1.75rem, 4vw, 3.25rem)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-80px',
              left: '-80px',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2.75rem',
              alignItems: 'start',
            }}
          >
            {/* Left Info */}
            <div>
              <span className="section-eyebrow" style={{ marginBottom: '0.85rem' }}>
                Get In Touch
              </span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                Let’s build something <span className="text-gradient">exceptional.</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '460px' }}>
                Let’s connect about Oracle Integration Cloud (OIC), VBCS &amp; Redwood architecture, MCP/AI engineering, or speaking &amp; collaboration opportunities.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.75rem' }}>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'Email copied to clipboard', 'email')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '0.9rem 1.1rem',
                    borderRadius: '14px',
                    background: 'var(--bg-hover)',
                    border: '1px solid var(--border)',
                    textAlign: 'left',
                    transition: 'border-color var(--transition)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                    <Mail size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <div style={{ minWidth: 0 }}>
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>
                        Email
                      </div>
                      <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-heading)', overflowWrap: 'anywhere' }}>
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                  {copiedField === 'email' ? (
                    <Check size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  ) : (
                    <Copy size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'Phone number copied', 'phone')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '0.9rem 1.1rem',
                    borderRadius: '14px',
                    background: 'var(--bg-hover)',
                    border: '1px solid var(--border)',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Phone size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <div>
                      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>
                        Phone
                      </div>
                      <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                        {PROFILE.phone}
                      </div>
                    </div>
                  </div>
                  {copiedField === 'phone' ? (
                    <Check size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  ) : (
                    <Copy size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  )}
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.9rem 1.1rem',
                    borderRadius: '14px',
                    background: 'var(--bg-hover)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <MapPin size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <div>
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>
                      Location
                    </div>
                    <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                      {PROFILE.location} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>• {PROFILE.origin}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.65rem 1.15rem', fontSize: '0.86rem' }}>
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.65rem 1.15rem', fontSize: '0.86rem' }}>
                  <Github size={16} /> GitHub
                </a>
                <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.65rem 1.15rem', fontSize: '0.86rem' }}>
                  <FileDown size={16} /> Resume
                </a>
              </div>
            </div>

            {/* Right Form — genuine mailto composer */}
            <motion.form
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                padding: '1.65rem',
                borderRadius: '18px',
                background: 'var(--bg-surface-solid)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Oracle Fusion role, consulting, or AI collaboration"
                  className="field-input"
                />
              </div>

              <div>
                <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the project, team, or opportunity..."
                  className="field-input"
                  style={{ resize: 'vertical', minHeight: '115px' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
                <Send size={16} />
                Compose Email Draft
              </button>

              <p style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', textAlign: 'center' }}>
                Opens your default email app with a pre-filled draft to {PROFILE.email}.
              </p>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
