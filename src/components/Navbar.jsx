import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { MdMenu, MdAdd, MdLightMode, MdDarkMode, MdLogout } from 'react-icons/md';
import { logoutUser } from '../redux/authSlice';
import { openModal, setSidebar, toggleTheme } from '../redux/uiSlice';
import Avatar from './Avatar';

export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const theme = useSelector((s) => s.ui.theme);
  const signOut = () =>
    dispatch(logoutUser()).unwrap().then(() => toast.success('Signed out')).catch((m) => toast.error(m));

  return (
    <header className="navbar">
      <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => dispatch(setSidebar(true))}><MdMenu size={22} /></button>
      <div className="nav-spacer" />
      <button className="btn primary" onClick={() => dispatch(openModal())}><MdAdd size={18} />Add expense</button>
      <button className="icon-btn" aria-label="Toggle theme" onClick={() => dispatch(toggleTheme())}>
        {theme === 'dark' ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
      </button>
      <Link to="/profile" className="user-chip"><Avatar user={user} /><span>{user.name || user.email}</span></Link>
      <button className="icon-btn" aria-label="Sign out" onClick={signOut}><MdLogout size={20} /></button>
    </header>
  );
}
