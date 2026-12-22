import { useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BugForm } from '../components/BugForm';
import { ErrorBox, Loading } from '../components/Status';
import { useFetch } from '../hooks/useFetch';
import { bugsApi } from '../services/api';

export default function EditBugPage() {
  const { id } = useParams();
  const navigate = useNavigate();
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

  async function save(values) {
    const updated = await bugsApi.update(id, values);
    navigate(`/bugs/${updated.id}`);
  }

  return (
    <section>
      <h1>Edit bug</h1>
      <BugForm initial={bug} submitLabel="Save changes" onSubmit={save} />
    </section>
  );
}
