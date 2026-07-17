// LoadingSpinner.jsx - Shown while waiting for Gemini to respond

import React from 'react';

function LoadingSpinner() {
  return (
    <div className="fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
      {/* Spinning Om symbol */}
      <div style={{ position: 'relative', width: '72px', height: '72px', margin: '0 auto 24px' }}>
        {/* Outer pulsing ring */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '1px solid var(--gold)',
          opacity: 0.3,
          animation: 'pulse-ring 2s ease-in-out infinite',
        }} />
        {/* Spinning ring */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '2px solid transparent',
          borderTopColor: 'var(--gold)',
          animation: 'spin 1s linear infinite',
        }} />
        {/* Om in the middle */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
        }}>
          🕉️
        </div>
      </div>

      {/* Text */}
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '16px',
        color: 'var(--gold)',
        marginBottom: '10px',
      }}>
        Seeking Wisdom
      </p>

      {/* Bouncing dots */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '12px' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: 'var(--gold)',
            animation: `dot-bounce 1.4s ease-in-out infinite`,
            animationDelay: `${i * 0.18}s`,
          }} />
        ))}
      </div>

      <p style={{ fontSize: '12px', color: 'var(--text-dimmer)' }}>
        Searching 700+ verses and consulting Gemini…
      </p>
    </div>
  );
}

export default LoadingSpinner;
