import { useCallback, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading, SeverityBadge, StatusBadge } from '../components/Status';

export default function BugDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [actionError, setActionError] = useState(null);
  const [busy, setBusy] = useState(false);
  const loader = useCallback((signal) => bugsApi.get(id, signal), [id]);
  const { data: bug, loading, error, retry } = useFetch(loader, [id]);

  if (loading) return <Loading label="Loading bug..." />;
  if (error?.status === 404) {
    return (
      <section className="state-box">
        <h1>Bug not found</h1>
        <p>{error.message}</p>
        <Link className="button" to="/bugs">Back to bugs</Link>
      </section>
    );
  }
  if (error) return <ErrorBox error={error} onRetry={retry} />;
  if (!bug) return null;

  async function changeStatus(status) {
    setBusy(true);
    setActionError(null);
    try {
      await bugsApi.patch(bug.id, { status });
      retry();
    } catch (caught) {
      setActionError(caught);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm(`Delete "${bug.title}"?`)) return;
    setBusy(true);
    try {
      await bugsApi.remove(bug.id);
      navigate('/bugs');
    } catch (caught) {
      setActionError(caught);
      setBusy(false);
    }
  }

  return (
    <article className="detail-card">
      <Link to={location.state?.from || '/bugs'}>← Back to bugs</Link>
      <h1>{bug.title}</h1>
      <div className="badges">
        <SeverityBadge severity={bug.severity} />
        <StatusBadge status={bug.status} />
      </div>
      <p className="lead">{bug.description || 'No description.'}</p>
      <dl>
        <div><dt>Assignee</dt><dd>{bug.assignee || 'Unassigned'}</dd></div>
        <div><dt>Sprint</dt><dd>{bug.sprint}</dd></div>
        <div><dt>Created</dt><dd>{new Date(bug.createdAt).toLocaleString()}</dd></div>
      </dl>
      {actionError && <ErrorBox error={actionError} />}
      <div className="actions">
        <Link className="button primary" to={`/bugs/${bug.id}/edit`}>Edit bug</Link>
        {bug.status !== 'in-progress' && (
          <button type="button" className="button" disabled={busy} onClick={() => changeStatus('in-progress')}>Start work</button>
        )}
        {bug.status !== 'resolved' && (
          <button type="button" className="button" disabled={busy} onClick={() => changeStatus('resolved')}>Resolve</button>
        )}
        {bug.status === 'resolved' && (
          <button type="button" className="button" disabled={busy} onClick={() => changeStatus('open')}>Reopen</button>
        )}
        <button type="button" className="button danger" disabled={busy} onClick={remove}>Delete</button>
      </div>
    </article>
  );
}
