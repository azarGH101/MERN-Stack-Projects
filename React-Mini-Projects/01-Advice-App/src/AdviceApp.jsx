import { useCallback, useEffect, useRef, useState } from 'react';

const API_URL = 'https://api.adviceslip.com/advice';

export default function AdviceApp() {
  const [advice, setAdvice] = useState('');
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const requestRef = useRef(null);
  const mountedRef = useRef(true);

  const getAdvice = useCallback(async () => {
    if (requestRef.current) return;

    const controller = new AbortController();
    requestRef.current = controller;
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL, {
        signal: controller.signal,
        cache: 'no-store',
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) {
        throw new Error(`Advice service returned HTTP ${response.status}.`);
      }

      const data = await response.json();
      const nextAdvice = data?.slip?.advice;

      if (typeof nextAdvice !== 'string' || !nextAdvice.trim()) {
        throw new Error('The service did not return a valid advice message.');
      }

      if (mountedRef.current) {
        setAdvice(nextAdvice.trim());
        setCount(previousCount => previousCount + 1);
      }
    } catch (fetchError) {
      if (fetchError.name !== 'AbortError' && mountedRef.current) {
        setError('Could not load advice right now. Please check your connection and try again.');
      }
    } finally {
      if (requestRef.current === controller) requestRef.current = null;
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    getAdvice();
    return () => {
      mountedRef.current = false;
      requestRef.current?.abort();
      requestRef.current = null;
    };
  }, [getAdvice]);

  return (
    <main className="page-shell">
      <section className="advice-card" aria-labelledby="page-title">
        <div className="brand-mark" aria-hidden="true">✦</div>
        <p className="eyebrow">A LITTLE DAILY INSPIRATION</p>
        <h1 id="page-title">Advice for you</h1>
        <p className="intro">A fresh thought can change the direction of your day.</p>

        <div className="advice-panel" aria-live="polite" aria-busy={loading}>
          {loading && !advice ? (
            <p className="message muted">Finding a little wisdom…</p>
          ) : advice ? (
            <blockquote className="message">“{advice}”</blockquote>
          ) : (
            <p className="message muted">Your next piece of advice is waiting.</p>
          )}
        </div>

        {error && <p className="error-message" role="alert">{error}</p>}

        <button className="advice-button" type="button" onClick={getAdvice} disabled={loading}>
          {loading ? <><span className="spinner" aria-hidden="true" /> Loading…</> : 'Get another advice'}
        </button>

        <p className="counter">You have read <strong>{count}</strong> {count === 1 ? 'piece' : 'pieces'} of advice</p>
        <p className="api-credit">Powered by the Advice Slip API</p>
      </section>
    </main>
  );
}