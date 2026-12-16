export default function Spinner({ full }) {
  return (
    <div className={full ? 'spinner-full' : 'spinner-inline'} role="status" aria-label="Loading">
      <span className="spinner" />
    </div>
  );
}
