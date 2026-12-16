import { MdEdit, MdDelete } from 'react-icons/md';
import { categoryMeta } from '../utils/constants';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Title</th><th>Category</th><th>Date</th><th>Payment</th><th className="num">Amount</th><th /></tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td><strong>{e.title}</strong>{e.description && <small className="sub">{e.description}</small>}</td>
              <td><span className="pill"><i style={{ background: categoryMeta(e.category).color }} />{e.category}</span></td>
              <td>{formatDate(e.date)}</td>
              <td>{e.paymentMethod}</td>
              <td className="num">{formatCurrency(e.amount)}</td>
              <td className="actions">
                <button className="icon-btn" aria-label={`Edit ${e.title}`} onClick={() => onEdit(e)}><MdEdit size={18} /></button>
                <button className="icon-btn danger" aria-label={`Delete ${e.title}`} onClick={() => onDelete(e)}><MdDelete size={18} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
