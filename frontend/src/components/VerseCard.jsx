// VerseCard.jsx - Displays a single Bhagavad Gita verse

import React, { useState } from 'react';

function VerseCard({ verse, index }) {
  // Toggle to show/hide the Sanskrit text
  const [showSanskrit, setShowSanskrit] = useState(false);

  return (
    <div
      className="fade-up"
      style={{
        background: 'var(--bg-card2)',
        border: '1px solid var(--border-card)',
        borderRadius: 'var(--radius)',
        padding: '22px 24px',
        animationDelay: `${index * 0.07}s`,
        /* Left accent line in gold */
        borderLeft: '3px solid var(--gold)',
      }}
    >
      {/* Top row: chapter/verse badge + lotus */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span style={{ fontSize: '11px', color: 'var(--gold)', opacity: 0.7, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Chapter
          </span>
          <span style={{ fontSize: '22px', fontFamily: 'var(--font-display)', color: 'var(--gold)', fontWeight: '600' }}>
            {verse.chapter}
          </span>
          <span style={{ color: 'var(--text-dimmer)', margin: '0 6px' }}>·</span>
          <span style={{ fontSize: '11px', color: 'var(--gold)', opacity: 0.7, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Verse
          </span>
          <span style={{ fontSize: '22px', fontFamily: 'var(--font-display)', color: 'var(--gold)', fontWeight: '600' }}>
            {verse.verse}
          </span>
        </div>
        <span style={{ fontSize: '18px', opacity: 0.3 }}>🪷</span>
      </div>

      {/* Translation */}
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '16px',
        lineHeight: '1.75',
        color: '#e8ddd0',
        fontStyle: 'italic',
        marginBottom: '12px',
        fontWeight: '300',
      }}>
        "{verse.translation}"
      </p>

      {/* Meaning/commentary */}
      <p style={{
        fontSize: '13.5px',
        lineHeight: '1.7',
        color: 'var(--text-dim)',
      }}>
        {verse.meaning}
      </p>

      {/* Sanskrit toggle */}
      <div style={{ marginTop: '14px' }}>
        <button
          onClick={() => setShowSanskrit(!showSanskrit)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-dimmer)',
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
          }}
          onMouseEnter={e => e.target.style.color = 'var(--gold)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-dimmer)'}
        >
          <span>{showSanskrit ? '▲' : '▼'}</span>
          <span>{showSanskrit ? 'Hide Sanskrit' : 'View Sanskrit'}</span>
        </button>

        {showSanskrit && (
          <div style={{
            marginTop: '10px',
            padding: '12px 14px',
            background: 'rgba(0,0,0,0.25)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(255,255,255,0.04)',
          }}>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '13px',
              color: 'rgba(232,166,40,0.65)',
              fontStyle: 'italic',
              lineHeight: '1.7',
            }}>
              {verse.text}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default VerseCard;
