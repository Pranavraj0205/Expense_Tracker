import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { MdClose } from 'react-icons/md';
import { closeModal } from '../redux/uiSlice';
import { createExpense, editExpense } from '../redux/expenseSlice';
import { CATEGORIES, PAYMENT_METHODS, todayISO } from '../utils/constants';

const blank = () => ({ title: '', amount: '', category: CATEGORIES[0].name, description: '', date: todayISO(), paymentMethod: PAYMENT_METHODS[0] });

export default function ExpenseForm() {
  const dispatch = useDispatch();
  const { open, expense } = useSelector((s) => s.ui.modal);
  const [form, setForm] = useState(blank());
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(expense ? { title: expense.title, amount: String(expense.amount), category: expense.category, description: expense.description || '', date: expense.date, paymentMethod: expense.paymentMethod } : blank());
  }, [open, expense]);

  if (!open) return null;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const close = () => dispatch(closeModal());

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.title.trim()) err.title = 'Add a title.';
    if (!(Number(form.amount) > 0)) err.amount = 'Enter an amount greater than 0.';
    if (!form.date) err.date = 'Pick a date.';
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    try {
      await dispatch(expense ? editExpense({ id: expense.id, data: form }) : createExpense(form)).unwrap();
      toast.success(expense ? 'Expense updated' : 'Expense added');
      close();
    } catch (m) {
      toast.error(m);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <form className="modal" onSubmit={submit} noValidate role="dialog" aria-modal="true" aria-label={expense ? 'Edit expense' : 'Add expense'}>
        <div className="modal-head">
          <h2>{expense ? 'Edit expense' : 'Add expense'}</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={close}><MdClose size={20} /></button>
        </div>
        <label className="field">Title
          <input value={form.title} onChange={set('title')} placeholder="e.g. Weekly groceries" autoFocus />
          {errors.title && <span className="err">{errors.title}</span>}
        </label>
        <div className="row2">
          <label className="field">Amount (₹)
            <input type="number" min="0" step="0.01" inputMode="decimal" value={form.amount} onChange={set('amount')} />
            {errors.amount && <span className="err">{errors.amount}</span>}
          </label>
          <label className="field">Date
            <input type="date" value={form.date} onChange={set('date')} />
            {errors.date && <span className="err">{errors.date}</span>}
          </label>
        </div>
        <div className="row2">
          <label className="field">Category
            <select value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}</select>
          </label>
          <label className="field">Payment method
            <select value={form.paymentMethod} onChange={set('paymentMethod')}>{PAYMENT_METHODS.map((p) => <option key={p}>{p}</option>)}</select>
          </label>
        </div>
        <label className="field">Description
          <textarea rows="3" value={form.description} onChange={set('description')} placeholder="Optional notes" />
        </label>
        <div className="modal-foot">
          <button type="button" className="btn" onClick={close}>Cancel</button>
          <button className="btn primary" disabled={saving}>{saving ? 'Saving…' : expense ? 'Save changes' : 'Add expense'}</button>
        </div>
      </form>
    </div>
  );
}
