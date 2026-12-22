import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { EmptyState, ErrorBox, Loading } from '../components/Status';

export default function HomePage() {
  const loader = useCallback((signal) => bugsApi.list({}, signal), []);
  const { data: bugs, loading, error, retry } = useFetch(loader);

  if (loading) return <Loading label="Loading dashboard..." />;
  if (error) return <ErrorBox error={error} onRetry={retry} />;
  if (!bugs?.length) return <EmptyState title="No bugs yet" text="Report the first bug to start tracking." />;

  const count = (status) => bugs.filter((bug) => bug.status === status).length;
  const critical = bugs.filter((bug) => bug.severity === 'critical' && bug.status !== 'resolved').length;

  return (
    <section>
      <p className="eyebrow">REST API · REACT ROUTER · AGILE · CI/CD</p>
      <h1>Bug Tracker</h1>
      <p className="lead">Report bugs, move them through the sprint, and resolve them with proof.</p>
      <div className="stats">
        <article><strong>{bugs.length}</strong><span>Total bugs</span></article>
        <article><strong>{count('open')}</strong><span>Open</span></article>
        <article><strong>{count('in-progress')}</strong><span>In progress</span></article>
        <article><strong>{count('resolved')}</strong><span>Resolved</span></article>
        <article><strong>{critical}</strong><span>Active critical</span></article>
      </div>
      <div className="actions">
        <Link className="button primary" to="/bugs">Browse bugs</Link>
        <Link className="button" to="/board">Open sprint board</Link>
        <Link className="button" to="/bugs/new">Report a bug</Link>
      </div>
    </section>
  );
}
