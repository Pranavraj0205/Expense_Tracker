export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <section className="auth-side">
        <div className="brand"><span className="brand-mark">L</span>Ledgerly</div>
        <h1>Know where every rupee goes.</h1>
        <p>Log expenses in seconds, see monthly patterns, and export your history to Excel.</p>
      </section>
      <section className="auth-card">
        <h2>{title}</h2>
        <p className="muted">{subtitle}</p>
        {children}
      </section>
    </div>
  );
}
