import { formatCurrency } from '../utils/mortgage';
import { deleteCalculation } from '../utils/storage';

export default function Saved({ saved, onUpdate }) {
  function handleDelete(id) {
    const updated = deleteCalculation(id);
    onUpdate(updated);
  }

  if (!saved.length) return <div className="card"><div className="empty-state">No saved calculations yet.<br />Use the calculator and hit save.</div></div>;

  return (
    <div className="card">
      <h3>Saved Calculations</h3>
      {saved.map(s => (
        <div key={s.id} className="saved-item">
          <div className="info">
            <span className="title">{s.label}</span>
            <span className="meta">{formatCurrency(s.monthly)}/mo · {new Date(s.date).toLocaleDateString()}</span>
          </div>
          <div className="actions">
            <button onClick={() => handleDelete(s.id)} title="Delete">🗑️</button>
          </div>
        </div>
      ))}
    </div>
  );
}
