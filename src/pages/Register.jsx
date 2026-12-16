import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FcGoogle } from 'react-icons/fc';
import { registerUser, googleLogin, clearAuthError } from '../redux/authSlice';
import AuthShell from '../components/AuthShell';

export default function Register() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [local, setLocal] = useState('');
  useEffect(() => { dispatch(clearAuthError()); }, [dispatch]);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setLocal('Passwords do not match.');
    setLocal('');
    dispatch(registerUser(form)).unwrap().then(() => toast.success('Account created')).catch(() => {});
  };
  const google = () => dispatch(googleLogin()).unwrap().then(() => toast.success('Signed in with Google')).catch(() => {});

  return (
    <AuthShell title="Create your account" subtitle="Your expenses stay private to you.">
      <form onSubmit={submit} className="stack">
        {(local || error) && <div className="banner error" role="alert">{local || error}</div>}
        <label className="field">Full name<input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
        <label className="field">Email<input type="email" required autoComplete="email" value={form.email} onChange={set('email')} /></label>
        <label className="field">Password<input type="password" required minLength={6} autoComplete="new-password" value={form.password} onChange={set('password')} /></label>
        <label className="field">Confirm password<input type="password" required autoComplete="new-password" value={form.confirm} onChange={set('confirm')} /></label>
        <button className="btn primary block" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
        <button type="button" className="btn block" onClick={google} disabled={loading}><FcGoogle size={20} />Continue with Google</button>
      </form>
      <p className="muted center">Already registered? <Link to="/login">Sign in</Link></p>
    </AuthShell>
  );
}
