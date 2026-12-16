import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FcGoogle } from 'react-icons/fc';
import { loginUser, googleLogin, sendResetEmail, clearAuthError } from '../redux/authSlice';
import AuthShell from '../components/AuthShell';

export default function Login() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  useEffect(() => { dispatch(clearAuthError()); }, [dispatch]);

  const submit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password })).unwrap().then(() => toast.success('Welcome back')).catch(() => {});
  };
  const google = () => dispatch(googleLogin()).unwrap().then(() => toast.success('Signed in with Google')).catch(() => {});
  const forgot = () => {
    if (!email) return toast.error('Enter your email first, then select Forgot password.');
    dispatch(sendResetEmail(email)).unwrap().then(() => toast.success('Reset link sent. Check your inbox.')).catch((m) => toast.error(m));
  };

  return (
    <AuthShell title="Sign in" subtitle="Pick up where you left off.">
      <form onSubmit={submit} className="stack">
        {error && <div className="banner error" role="alert">{error}</div>}
        <label className="field">Email<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="field">Password<input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button type="button" className="link-btn" onClick={forgot}>Forgot password?</button>
        <button className="btn primary block" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
        <button type="button" className="btn block" onClick={google} disabled={loading}><FcGoogle size={20} />Continue with Google</button>
      </form>
      <p className="muted center">New here? <Link to="/register">Create an account</Link></p>
    </AuthShell>
  );
}
