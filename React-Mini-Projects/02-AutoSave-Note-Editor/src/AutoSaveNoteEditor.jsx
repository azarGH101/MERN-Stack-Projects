import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'userTextInput';
const DEBOUNCE_DELAY = 1500;
const SAVED_FEEDBACK_DELAY = 1200;

const STATUS = {
  IDLE: 'Idle',
  TYPING: 'Typing',
  SAVING: 'Saving…',
  SAVED: 'Saved',
  ERROR: 'Not saved'
};

function readSavedNote() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export default function AutoSaveNoteEditor() {
  const [note, setNote] = useState(readSavedNote);
  const [status, setStatus] = useState(() => readSavedNote() ? STATUS.SAVED : STATUS.IDLE);
  const [lastSavedAt, setLastSavedAt] = useState('');
  const debounceTimerRef = useRef(null);
  const savedFeedbackTimerRef = useRef(null);

  useEffect(() => {
    window.clearTimeout(debounceTimerRef.current);
    window.clearTimeout(savedFeedbackTimerRef.current);

    if (!note.trim()) {
      setStatus(STATUS.IDLE);
      setLastSavedAt('');
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        setStatus(STATUS.ERROR);
      }
      return undefined;
    }

    setStatus(STATUS.TYPING);
    debounceTimerRef.current = window.setTimeout(() => {
      setStatus(STATUS.SAVING);
      try {
        window.localStorage.setItem(STORAGE_KEY, note);
        setLastSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        setStatus(STATUS.SAVED);
      } catch {
        setStatus(STATUS.ERROR);
      }
    }, DEBOUNCE_DELAY);

    return () => {
      window.clearTimeout(debounceTimerRef.current);
      window.clearTimeout(savedFeedbackTimerRef.current);
    };
  }, [note]);

  function handleClear() {
    window.clearTimeout(debounceTimerRef.current);
    window.clearTimeout(savedFeedbackTimerRef.current);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setNote('');
      setStatus(STATUS.IDLE);
      setLastSavedAt('');
    } catch {
      setStatus(STATUS.ERROR);
    }
  }

  const statusClass = {
    [STATUS.IDLE]: 'idle',
    [STATUS.TYPING]: 'typing',
    [STATUS.SAVING]: 'saving',
    [STATUS.SAVED]: 'saved',
    [STATUS.ERROR]: 'error'
  }[status];

  return (
    <main className="page">
      <section className="editor-card" aria-labelledby="editor-title">
        <header className="editor-header">
          <div className="brand-icon" aria-hidden="true">✎</div>
          <p className="eyebrow">YOUR THOUGHTS, KEPT SAFE</p>
          <h1 id="editor-title">Auto-Save Note Editor</h1>
          <p className="subtitle">Write freely. Your note saves automatically.</p>
        </header>

        <div className="status-row">
          <span className="status-label">SAVE STATUS</span>
          <span className={`status-badge ${statusClass}`} role="status" aria-live="polite">
            <span className="status-dot" aria-hidden="true" />
            {status}
          </span>
        </div>

        <label className="sr-only" htmlFor="note-editor">Your note</label>
        <textarea
          id="note-editor"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Start writing your note here…"
          spellCheck="true"
        />

        <div className="editor-footer">
          <span className="character-count">{note.length} characters</span>
          <button type="button" className="clear-button" onClick={handleClear} disabled={!note}>
            Clear note
          </button>
        </div>

        <p className="save-hint">
          {status === STATUS.TYPING && 'Waiting for you to stop typing…'}
          {status === STATUS.SAVING && 'Saving your latest changes to this browser…'}
          {status === STATUS.SAVED && (lastSavedAt ? `Saved locally at ${lastSavedAt}` : 'Your note is saved in this browser.')}
          {status === STATUS.IDLE && 'Your editor is empty.'}
          {status === STATUS.ERROR && 'Could not access browser storage. Check your browser settings.'}
        </p>
        <p className="privacy-note">Your note stays in this browser's local storage. It is not sent to a server.</p>
      </section>
    </main>
  );
}