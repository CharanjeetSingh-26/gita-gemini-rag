// App.jsx - The main component that holds everything together

import React, { useState } from 'react';
import SearchBar      from './components/SearchBar';
import AnswerCard     from './components/AnswerCard';
import VerseCard      from './components/VerseCard';
import LoadingSpinner from './components/LoadingSpinner';
import { askGita }    from './utils/api';

function App() {
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);   // { answer, verses, query }
  const [error,   setError]   = useState(null);

  // Called when user submits a question
  async function handleQuery(query) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await askGita(query);
      setResult(data);
    } catch (err) {
      const msg = err.response?.data?.error || 'Could not connect to the server. Is the backend running?';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* ── Header ─────────────────────────────────────── */}
      <header style={{ textAlign: 'center', padding: '56px 20px 36px' }}>
        {/* Decorative top dots */}
        <div style={{ marginBottom: '28px', opacity: 0.4, letterSpacing: '12px', color: 'var(--gold)' }}>
          ✦ ✦ ✦
        </div>

        {/* App title */}
        <h1
          className="gold-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 6vw, 62px)',
            fontWeight: '700',
            lineHeight: 1.1,
            marginBottom: '10px',
          }}
        >
          Bhagavad Gita
        </h1>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(18px, 3vw, 28px)',
            fontWeight: '400',
            color: 'rgba(240,230,211,0.6)',
            marginBottom: '18px',
            letterSpacing: '0.08em',
          }}
        >
          AI Guide
        </h2>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '17px',
          color: 'var(--text-dim)',
          fontStyle: 'italic',
          fontWeight: '300',
          maxWidth: '520px',
          margin: '0 auto 10px',
          lineHeight: 1.7,
        }}>
          Ask your deepest questions. Receive answers grounded in 700+ verses of the Gita, powered by Gemini AI.
        </p>

        <div style={{ fontSize: '28px', opacity: 0.25, marginTop: '16px' }}>🕉️</div>
      </header>

      {/* ── Main content ───────────────────────────────── */}
      <main style={{
        flex: 1,
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        padding: '0 20px 80px',
      }}>

        {/* Search bar */}
        <section style={{ marginBottom: '44px' }}>
          <SearchBar onSubmit={handleQuery} isLoading={loading} />
        </section>

        {/* Loading */}
        {loading && <LoadingSpinner />}

        {/* Error */}
        {error && !loading && (
          <div className="card fade-in" style={{
            padding: '28px',
            textAlign: 'center',
            border: '1px solid rgba(224,82,82,0.25)',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>⚠️</div>
            <p style={{ fontSize: '16px', color: '#e05252', marginBottom: '6px', fontWeight: '500' }}>
              Something went wrong
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>{error}</p>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Gemini's answer */}
            <AnswerCard answer={result.answer} query={result.query} />

            {/* Source verses */}
            <div>
              {/* Section label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                <span style={{
                  fontSize: '11px',
                  color: 'var(--gold)',
                  opacity: 0.7,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}>
                  {result.verses.length} Source Verses
                </span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              </div>

              {/* Verse cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {result.verses.map((verse, i) => (
                  <VerseCard
                    key={`${verse.chapter}-${verse.verse}`}
                    verse={verse}
                    index={i}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty state - shown before any search */}
        {!result && !loading && !error && (
          <div className="fade-in" style={{ textAlign: 'center', padding: '48px 20px', opacity: 0.4 }}>
            <div style={{ fontSize: '52px', marginBottom: '16px' }}>📖</div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--gold)', marginBottom: '8px' }}>
              The wisdom of the Gita awaits
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>
              Type your question above to begin
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer style={{
        textAlign: 'center',
        padding: '20px',
        borderTop: '1px solid var(--border-card)',
      }}>
        <p style={{ fontSize: '12px', color: 'var(--text-dimmer)' }}>
          All answers are grounded in the Bhagavad Gita · Powered by Google Gemini
        </p>
      </footer>

    </div>
  );
}

export default App;
