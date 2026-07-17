// AnswerCard.jsx - Shows the AI-generated answer from Gemini

import React from 'react';

function AnswerCard({ answer, query }) {
  return (
    <div
      className="card-gold fade-up"
      style={{ padding: '32px' }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
        {/* Icon */}
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #e8a628, #d4860e)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px',
          flexShrink: 0,
        }}>
          🕉️
        </div>

        <div>
          <p style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Gita Wisdom
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-dim)', fontStyle: 'italic' }}>
            "{query}"
          </p>
        </div>
      </div>

      {/* Divider */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(to right, var(--gold), transparent)',
        opacity: 0.3,
        marginBottom: '24px',
      }} />

      {/* The actual answer text */}
      <div style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '18px',
        lineHeight: '1.85',
        color: 'var(--text)',
        fontWeight: '300',
        /* Preserve line breaks from Gemini's response */
        whiteSpace: 'pre-wrap',
      }}>
        {answer}
      </div>

      {/* Footer note */}
      <div style={{
        marginTop: '24px',
        paddingTop: '16px',
        borderTop: '1px solid var(--border-card)',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}>
        <span style={{ fontSize: '13px' }}>✨</span>
        <span style={{ fontSize: '12px', color: 'var(--text-dimmer)' }}>
          Answer grounded in the Bhagavad Gita verses shown below
        </span>
      </div>
    </div>
  );
}

export default AnswerCard;
