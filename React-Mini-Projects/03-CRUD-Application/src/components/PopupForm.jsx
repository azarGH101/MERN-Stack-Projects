import { useEffect, useRef } from 'react';

export default function PopupForm({ mode, form, error, onChange, onSubmit, onClose }) {
  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus();
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{mode === 'create' ? 'NEW ENTRY' : 'EDIT ENTRY'}</p>
            <h2 id="modal-title">{mode === 'create' ? 'Add a record' : 'Update record'}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <label className="field-label" htmlFor="record-name">Name</label>
          <input ref={nameInputRef} id="record-name" name="name" value={form.name}
            onChange={onChange} placeholder="Enter full name" maxLength={80} />

          <label className="field-label" htmlFor="record-age">Age</label>
          <input id="record-age" name="age" type="number" min="1" max="120"
            value={form.age} onChange={onChange} placeholder="Enter age" />

          <label className="field-label" htmlFor="record-city">City</label>
          <input id="record-city" name="city" value={form.city}
            onChange={onChange} placeholder="Enter city" maxLength={80} />

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
            <button className="primary-button" type="submit">
              {mode === 'create' ? 'Save record' : 'Save changes'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}