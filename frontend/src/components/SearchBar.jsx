// SearchBar.jsx - The input area where users type their question

import React, { useState } from 'react';

// Some example questions to help users get started
const SAMPLES = [
  'How do I deal with anxiety and fear?',
  'What is the purpose of life?',
  'How should I handle grief and loss?',
  'What does the Gita say about anger?',
  'How to find inner peace?',
  'How do I control my mind?',
  'What is karma yoga?',
  'How to deal with failure?',
];

function SearchBar({ onSubmit, isLoading }) {
  const [query, setQuery] = useState('');

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onSubmit(query.trim());
  }

  // Click a sample question to fill the input
  function handleSample(q) {
    setQuery(q);
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Input form */}
      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'flex',
          gap: '10px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '8px 8px 8px 16px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
        }}>
          {/* Om icon */}
          <span style={{ fontSize: '22px', alignSelf: 'center', opacity: 0.5 }}>🕉️</span>

          {/* Text input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask the Gita anything… e.g. How do I deal with fear?"
            maxLength={500}
            disabled={isLoading}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text)',
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              padding: '10px 0',
            }}
          />

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            style={{
              background: 'linear-gradient(135deg, #e8a628, #d4860e)',
              color: '#0c0a14',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 22px',
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              fontWeight: '600',
              letterSpacing: '0.05em',
              cursor: isLoading || !query.trim() ? 'not-allowed' : 'pointer',
              opacity: isLoading || !query.trim() ? 0.5 : 1,
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s',
            }}
          >
            {isLoading ? 'Seeking...' : 'Seek Wisdom ✦'}
          </button>
        </div>
      </form>

      {/* Sample questions */}
      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <p style={{
          fontSize: '11px',
          color: 'var(--text-dimmer)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '10px',
        }}>
          ✦ Try asking ✦
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
          {SAMPLES.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSample(q)}
              disabled={isLoading}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(232,166,40,0.18)',
                borderRadius: '20px',
                color: 'var(--text-dim)',
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                padding: '5px 14px',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.target.style.borderColor = 'rgba(232,166,40,0.5)';
                e.target.style.color = 'var(--gold)';
              }}
              onMouseLeave={e => {
                e.target.style.borderColor = 'rgba(232,166,40,0.18)';
                e.target.style.color = 'var(--text-dim)';
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
