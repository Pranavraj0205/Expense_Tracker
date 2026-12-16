import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { logoutUser } from '../redux/authSlice';
import { selectExpenses } from '../redux/expenseSlice';
import { toggleTheme } from '../redux/uiSlice';
import { formatCurrency } from '../utils/formatCurrency';
import Avatar from '../components/Avatar';

export default function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const theme = useSelector((s) => s.ui.theme);
  const items = useSelector(selectExpenses);
  const total = items.reduce((t, e) => t + e.amount, 0);
  return (
    <>
      <h1 className="page-title">Profile</h1>
      <section className="panel profile">
        <Avatar user={user} size={72} />
        <div><h2>{user.name || 'Your account'}</h2><p className="muted">{user.email}</p></div>
      </section>
      <section className="panel">
        <h3>Summary</h3>
        <p>{items.length} expense{items.length === 1 ? '' : 's'} tracked, {formatCurrency(total)} in total.</p>
        <div className="btn-row">
          <button className="btn" onClick={() => dispatch(toggleTheme())}>Switch to {theme === 'dark' ? 'light' : 'dark'} theme</button>
          <button className="btn danger-btn" onClick={() => dispatch(logoutUser()).unwrap().then(() => toast.success('Signed out')).catch((m) => toast.error(m))}>Sign out</button>
        </div>
      </section>
    </>
  );
}
