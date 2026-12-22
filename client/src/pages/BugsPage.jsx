import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { EmptyState, ErrorBox, Loading, SeverityBadge, StatusBadge } from '../components/Status';

export default function BugsPage() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') || '';
  const severity = params.get('severity') || '';
  const q = params.get('q') || '';
  const page = Number(params.get('page') || 1);

  const loader = useCallback(
    (signal) => bugsApi.list({ status, severity, q, page, limit: 5 }, signal),
    [status, severity, q, page],
  );
  const { data, loading, error, retry } = useFetch(loader, [status, severity, q, page]);

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    if (name !== 'page') next.delete('page');
    setParams(next);
  }

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Bugs</h1>
          <p>Filters live in the URL, so refresh keeps this view.</p>
        </div>
        <Link className="button primary" to="/bugs/new">Report bug</Link>
      </div>

      <form className="filters" onSubmit={(event) => event.preventDefault()}>
        <label>
          Search title
          <input value={q} onChange={(event) => update('q', event.target.value)} placeholder="login" />
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => update('status', event.target.value)}>
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </label>
        <label>
          Severity
          <select value={severity} onChange={(event) => update('severity', event.target.value)}>
            <option value="">All severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </label>
        <button type="button" className="button" onClick={() => setParams({})}>Clear</button>
      </form>

      {loading && <Loading />}
      {error && <ErrorBox error={error} onRetry={retry} />}
      {!loading && !error && data?.items?.length === 0 && (
        <EmptyState title="No bugs found" text="Try another search, status or severity." />
      )}
      {!loading && !error && data?.items?.length > 0 && (
        <>
          <p>{data.total} bug(s) found · page {data.page} of {data.pages}</p>
          <div className="bug-list">
            {data.items.map((bug) => (
              <article className="bug-card" key={bug.id}>
                <div>
                  <Link to={`/bugs/${bug.id}`} state={{ from: `/bugs?${params.toString()}` }}>
                    <h2>{bug.title}</h2>
                  </Link>
                  <p>{bug.description || 'No description.'}</p>
                  <small>Assignee: {bug.assignee || 'Unassigned'} · Sprint {bug.sprint}</small>
                </div>
                <div className="badges">
                  <SeverityBadge severity={bug.severity} />
                  <StatusBadge status={bug.status} />
                </div>
              </article>
            ))}
          </div>
          <div className="actions">
            <button type="button" className="button" disabled={page <= 1} onClick={() => update('page', String(page - 1))}>Previous</button>
            <button type="button" className="button" disabled={page >= data.pages} onClick={() => update('page', String(page + 1))}>Next</button>
          </div>
        </>
      )}
    </section>
  );
}
