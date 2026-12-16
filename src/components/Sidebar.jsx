import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MdSpaceDashboard, MdReceiptLong, MdPerson } from 'react-icons/md';
import { setSidebar } from '../redux/uiSlice';

const links = [
  { to: '/', label: 'Dashboard', icon: MdSpaceDashboard },
  { to: '/expenses', label: 'Expenses', icon: MdReceiptLong },
  { to: '/profile', label: 'Profile', icon: MdPerson },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.sidebarOpen);
  const close = () => dispatch(setSidebar(false));
  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand"><span className="brand-mark">L</span>Ledgerly</div>
        <nav>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={20} />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {open && <div className="scrim" onClick={close} />}
    </>
  );
}
