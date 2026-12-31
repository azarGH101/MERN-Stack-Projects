import { useMemo, useReducer, useState } from 'react';
import PopupForm from './components/PopupForm.jsx';
import RecordTable from './components/RecordTable.jsx';

const ACTIONS = {
  ADD: 'records/add',
  UPDATE: 'records/update',
  DELETE: 'records/delete'
};

const initialRecords = [
  { id: 'seed-1', name: 'Aarav Kumar', age: 26, city: 'Chennai' },
  { id: 'seed-2', name: 'Meera Raj', age: 29, city: 'Coimbatore' },
  { id: 'seed-3', name: 'Arun Prakash', age: 24, city: 'Madurai' }
];

function recordsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [...state, action.payload];
    case ACTIONS.UPDATE:
      return state.map(record =>
        record.id === action.payload.id ? action.payload : record
      );
    case ACTIONS.DELETE:
      return state.filter(record => record.id !== action.payload);
    default:
      return state;
  }
}

const emptyForm = { name: '', age: '', city: '' };

export default function CRUDApplication() {
  const [records, dispatch] = useReducer(recordsReducer, initialRecords);
  const [searchText, setSearchText] = useState('');
  const [modalMode, setModalMode] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');

  const filteredRecords = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return records;

    return records.filter(record =>
      record.name.toLowerCase().includes(query) ||
      String(record.age).includes(query) ||
      record.city.toLowerCase().includes(query)
    );
  }, [records, searchText]);

  function openCreateModal() {
    setForm(emptyForm);
    setFormError('');
    setModalMode('create');
  }

  function openEditModal(record) {
    setForm({
      id: record.id,
      name: record.name,
      age: String(record.age),
      city: record.city
    });
    setFormError('');
    setModalMode('edit');
  }

  function closeModal() {
    setModalMode(null);
    setFormError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const city = form.city.trim();
    const age = Number(form.age);

    if (!name || !city || form.age === '') {
      setFormError('Please complete all fields.');
      return;
    }
    if (!Number.isInteger(age) || age < 1 || age > 120) {
      setFormError('Enter a valid age between 1 and 120.');
      return;
    }

    const record = { id: form.id ?? crypto.randomUUID(), name, age, city };
    dispatch({
      type: modalMode === 'create' ? ACTIONS.ADD : ACTIONS.UPDATE,
      payload: record
    });
    closeModal();
  }

  function deleteRecord(id) {
    dispatch({ type: ACTIONS.DELETE, payload: id });
  }

  return (
    <main className="app-shell">
      <section className="workspace" aria-labelledby="page-title">
        <header className="page-header">
          <div>
            <p className="eyebrow">REACT MINI PROJECT · 03</p>
            <h1 id="page-title">Record Manager</h1>
            <p className="subtitle">Create, search, update, and manage your records.</p>
          </div>
          <div className="total-card" aria-live="polite">
            <span className="total-number">{records.length}</span>
            <span className="total-label">Total records</span>
          </div>
        </header>

        <div className="toolbar">
          <label className="search-box">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <span className="sr-only">Search records</span>
            <input
              type="search"
              value={searchText}
              onChange={event => setSearchText(event.target.value)}
              placeholder="Search by name, age, or city…"
            />
          </label>
          <button className="primary-button" type="button" onClick={openCreateModal}>
            <span aria-hidden="true">＋</span> Add record
          </button>
        </div>

        <div className="table-card">
          <div className="table-heading">
            <div>
              <h2>All records</h2>
              <p>{filteredRecords.length} {filteredRecords.length === 1 ? 'result' : 'results'} shown</p>
            </div>
            {searchText && (
              <button className="clear-search" type="button" onClick={() => setSearchText('')}>
                Clear search
              </button>
            )}
          </div>
          <RecordTable
            records={filteredRecords}
            onEdit={openEditModal}
            onDelete={deleteRecord}
          />
        </div>
        <p className="footer-note">React · useReducer · useMemo · Component-based UI</p>
      </section>

      {modalMode && (
        <PopupForm
          mode={modalMode}
          form={form}
          error={formError}
          onChange={event => {
            const { name, value } = event.target;
            setForm(current => ({ ...current, [name]: value }));
          }}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      )}
    </main>
  );
}