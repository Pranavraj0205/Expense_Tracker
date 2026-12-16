import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { MdSearch, MdFileDownload } from 'react-icons/md';
import { selectExpenses, selectFilteredExpenses, selectFilters, setFilter, resetFilters, removeExpense } from '../redux/expenseSlice';
import { openModal } from '../redux/uiSlice';
import { CATEGORIES } from '../utils/constants';
import { exportToExcel } from '../utils/exportToExcel';
import ExpenseTable from '../components/ExpenseTable';
import ExpenseCard from '../components/ExpenseCard';
import Spinner from '../components/Spinner';

export default function Expenses() {
  const dispatch = useDispatch();
  const all = useSelector(selectExpenses);
  const list = useSelector(selectFilteredExpenses);
  const f = useSelector(selectFilters);
  const loading = useSelector((s) => s.expenses.loading);

  const onEdit = (e) => dispatch(openModal(e));
  const onDelete = (e) => {
    if (!window.confirm(`Delete "${e.title}"? This can't be undone.`)) return;
    dispatch(removeExpense(e.id)).unwrap().then(() => toast.success('Expense deleted')).catch((m) => toast.error(m));
  };
  const upd = (k) => (e) => dispatch(setFilter({ [k]: e.target.value }));
  const exportRows = (rows, name) => {
    if (!rows.length) return toast.error('There are no expenses to export.');
    exportToExcel(rows, name);
    toast.success(`Exported ${rows.length} expense${rows.length > 1 ? 's' : ''}`);
  };
  const filtered = list.length !== all.length;

  return (
    <>
      <div className="panel-head">
        <h1 className="page-title">Expenses</h1>
        <div className="btn-row">
          <button className="btn" onClick={() => exportRows(list, 'expense-history-filtered.xlsx')} disabled={!filtered}><MdFileDownload size={18} />Export filtered</button>
          <button className="btn" onClick={() => exportRows(all, 'expense-history.xlsx')}><MdFileDownload size={18} />Export all</button>
        </div>
      </div>
      <div className="filters panel">
        <label className="search"><MdSearch size={18} /><input placeholder="Search by title" value={f.search} onChange={upd('search')} aria-label="Search by title" /></label>
        <select value={f.category} onChange={upd('category')} aria-label="Filter by category">
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
        <label className="inline">From<input type="date" value={f.dateFrom} onChange={upd('dateFrom')} /></label>
        <label className="inline">To<input type="date" value={f.dateTo} onChange={upd('dateTo')} /></label>
        <select value={`${f.sortBy}-${f.sortDir}`} aria-label="Sort expenses" onChange={(e) => { const [sortBy, sortDir] = e.target.value.split('-'); dispatch(setFilter({ sortBy, sortDir })); }}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
        <button className="btn" onClick={() => dispatch(resetFilters())}>Reset</button>
      </div>
      {loading ? <Spinner /> : !list.length ? (
        <div className="empty">
          <h2>{all.length ? 'No expenses match these filters' : 'No expenses yet'}</h2>
          <p>{all.length ? 'Try a different search or reset the filters.' : 'Add an expense to start tracking.'}</p>
          {!all.length && <button className="btn primary" onClick={() => dispatch(openModal())}>Add expense</button>}
        </div>
      ) : (
        <>
          <ExpenseTable expenses={list} onEdit={onEdit} onDelete={onDelete} />
          <div className="card-list">{list.map((e) => <ExpenseCard key={e.id} expense={e} onEdit={onEdit} onDelete={onDelete} />)}</div>
          <p className="muted">Showing {list.length} of {all.length}</p>
        </>
      )}
    </>
  );
}
