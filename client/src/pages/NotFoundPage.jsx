import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="state-box">
      <h1>Page not found</h1>
      <p>The page you asked for does not exist.</p>
      <Link className="button primary" to="/">Back to dashboard</Link>
    </section>
  );
}
