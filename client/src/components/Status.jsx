export function Loading({ label = 'Loading bugs...' }) {
  return <p className="state-box" role="status">{label}</p>;
}

export function ErrorBox({ error, onRetry }) {
  return (
    <section className="state-box error-box" role="alert">
      <h2>Something went wrong</h2>
      <p>{error?.message || 'Unexpected error'}</p>
      {onRetry && (
        <button type="button" className="button" onClick={onRetry}>
          Retry
        </button>
      )}
    </section>
  );
}

export function EmptyState({ title, text }) {
  return (
    <section className="state-box">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

export function SeverityBadge({ severity }) {
  return <span className={`badge severity-${severity}`}>{severity}</span>;
}

export function StatusBadge({ status }) {
  return <span className={`badge status-${status}`}>{status}</span>;
}
