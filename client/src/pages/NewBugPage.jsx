import { useNavigate } from 'react-router-dom';
import { BugForm } from '../components/BugForm';
import { bugsApi } from '../services/api';

export default function NewBugPage() {
  const navigate = useNavigate();

  async function create(values) {
    const bug = await bugsApi.create(values);
    navigate(`/bugs/${bug.id}`);
  }

  return (
    <section>
      <h1>Report a bug</h1>
      <p>Server validation errors appear beside the field that needs fixing.</p>
      <BugForm submitLabel="Create bug" onSubmit={create} />
    </section>
  );
}
