import React from 'react';
import { ECOSYSTEM_MARQUEE } from '../data/portfolioData';

const BrandCarousel = () => {
  const doubled = [...ECOSYSTEM_MARQUEE, ...ECOSYSTEM_MARQUEE];

  return (
    <div
      className="marquee-wrap"
      aria-label="Technologies and enterprise clients"
      style={{
        width: '100%',
        overflow: 'hidden',
        padding: '1.1rem 0',
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, var(--bg-page) 0%, transparent 12%, transparent 88%, var(--bg-page) 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <div className="marquee-track">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2.75rem',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.82rem',
                fontWeight: 500,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: 'var(--accent)',
                opacity: 0.65,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandCarousel;
