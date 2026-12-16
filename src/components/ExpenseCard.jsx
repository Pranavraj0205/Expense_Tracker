import { MdEdit, MdDelete } from 'react-icons/md';
import { categoryMeta } from '../utils/constants';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function ExpenseCard({ expense: e, onEdit, onDelete }) {
  return (
    <article className="exp-card">
      <span className="cat-dot" style={{ background: categoryMeta(e.category).color }} />
      <div className="exp-main">
        <strong>{e.title}</strong>
        <small><span>{e.category}</span><span>{formatDate(e.date)}</span><span>{e.paymentMethod}</span></small>
        {e.description && <p>{e.description}</p>}
      </div>
      <div className="exp-side">
        <span className="amt">{formatCurrency(e.amount)}</span>
        {onEdit && (
          <span className="actions">
            <button className="icon-btn" aria-label={`Edit ${e.title}`} onClick={() => onEdit(e)}><MdEdit size={18} /></button>
            <button className="icon-btn danger" aria-label={`Delete ${e.title}`} onClick={() => onDelete(e)}><MdDelete size={18} /></button>
          </span>
        )}
      </div>
    </article>
  );
}
