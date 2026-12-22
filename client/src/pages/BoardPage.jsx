import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { EmptyState, ErrorBox, Loading, SeverityBadge } from '../components/Status';

const columns = [
  ['open', 'Open'],
  ['in-progress', 'In progress'],
  ['resolved', 'Resolved'],
];

export default function BoardPage() {
  const [params, setParams] = useSearchParams();
  const sprint = params.get('sprint') || '1';
  const [moveError, setMoveError] = useState(null);
  const [movingId, setMovingId] = useState(null);
  const loader = useCallback(
    (signal) => bugsApi.list({ sprint }, signal),
    [sprint],
  );
  const { data: bugs, loading, error, retry } = useFetch(loader, [sprint]);

  async function move(bug, status) {
    setMovingId(bug.id);
    setMoveError(null);
    try {
      await bugsApi.patch(bug.id, { status });
      retry();
    } catch (caught) {
      setMoveError(caught);
    } finally {
      setMovingId(null);
    }
  }

  const total = bugs?.length || 0;
  const resolved = bugs?.filter((bug) => bug.status === 'resolved').length || 0;
  const remaining = total - resolved;
  const progress = total ? Math.round((resolved / total) * 100) : 0;

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Sprint board</h1>
          <p>Move a bug with PATCH; the board reloads from the API after every move.</p>
        </div>
        <label>
          Sprint
          <select value={sprint} onChange={(event) => setParams({ sprint: event.target.value })}>
            <option value="1">Sprint 1</option>
            <option value="2">Sprint 2</option>
          </select>
        </label>
      </div>

      {loading && <Loading label="Loading board..." />}
      {error && <ErrorBox error={error} onRetry={retry} />}
      {moveError && <ErrorBox error={moveError} />}
      {!loading && !error && total === 0 && (
        <EmptyState title="No bugs in this sprint" text="Choose another sprint or report a bug." />
      )}
      {!loading && !error && total > 0 && (
        <>
          <section className="burndown" aria-label="Sprint progress">
            <div>
              <strong>{resolved} of {total} resolved</strong>
              <span>{remaining} remaining · {progress}% complete</span>
            </div>
            <svg viewBox="0 0 100 12" role="img" aria-label={`${progress}% resolved`}>
              <rect x="0" y="2" width="100" height="8" rx="4" className="burndown-track" />
              <rect x="0" y="2" width={progress} height="8" rx="4" className="burndown-fill" />
            </svg>
          </section>
          <div className="board">
            {columns.map(([status, label]) => {
              const items = bugs.filter((bug) => bug.status === status);
              return (
                <section className="board-column" key={status}>
                  <h2>{label} <span>{items.length}</span></h2>
                  {items.length === 0 && <p className="muted">No bugs here.</p>}
                  {items.map((bug) => (
                    <article className="board-card" key={bug.id}>
                      <Link to={`/bugs/${bug.id}`}><h3>{bug.title}</h3></Link>
                      <p>{bug.assignee || 'Unassigned'}</p>
                      <SeverityBadge severity={bug.severity} />
                      <div className="move-actions">
                        {columns.filter(([next]) => next !== status).map(([next, nextLabel]) => (
                          <button
                            key={next}
                            type="button"
                            disabled={movingId === bug.id}
                            onClick={() => move(bug, next)}
                          >
                            Move to {nextLabel}
                          </button>
                        ))}
                      </div>
                    </article>
                  ))}
                </section>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
