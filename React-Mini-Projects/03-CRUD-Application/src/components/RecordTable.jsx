export default function RecordTable({ records, onEdit, onDelete }) {
  if (records.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">▤</span>
        <h3>No records found</h3>
        <p>Try another search or add a new record to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
            <th scope="col">City</th>
            <th scope="col" className="actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={record.id}>
              <td className="row-number">{String(index + 1).padStart(2, '0')}</td>
              <td className="person-cell">
                <span className="avatar" aria-hidden="true">{record.name.charAt(0).toUpperCase()}</span>
                <span>{record.name}</span>
              </td>
              <td>{record.age}</td>
              <td>{record.city}</td>
              <td className="row-actions">
                <button className="edit-button" type="button" onClick={() => onEdit(record)}
                  aria-label={`Edit ${record.name}`}>Edit</button>
                <button className="delete-button" type="button" onClick={() => onDelete(record.id)}
                  aria-label={`Delete ${record.name}`}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}