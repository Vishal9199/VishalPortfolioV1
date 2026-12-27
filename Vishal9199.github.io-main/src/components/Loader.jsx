import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const Loader = ({ finishLoading }) => {
  useEffect(() => {
    const timer = setTimeout(finishLoading, 520);
    return () => clearTimeout(timer);
  }, [finishLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'var(--bg-page)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          color: 'var(--accent-contrast)',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.15rem',
          fontWeight: 700,
          boxShadow: '0 14px 40px -10px var(--accent-glow)',
        }}
      >
        {PROFILE.initials}
      </motion.div>
      <div
        style={{
          width: '120px',
          height: '2px',
          background: 'var(--border)',
          borderRadius: '99px',
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ width: '100%', height: '100%', background: 'var(--accent)' }}
        />
      </div>
    </motion.div>
  );
};

export default Loader;
