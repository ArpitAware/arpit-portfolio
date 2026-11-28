import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="nf">
      <div>
        <p className="nf__code">Error 404</p>
        <h1 className="nf__title">
          Dead <em>link</em>
        </h1>
        <p className="body" style={{ marginTop: '1rem' }}>
          This page was never built, or it moved.
        </p>
        <div className="nf__actions">
          <Link to="/" className="btn btn--primary">
            <ArrowLeft className="btn__icon" aria-hidden="true" />
            Back home
          </Link>
          <Link to="/projects" className="btn btn--ghost">
            See projects
          </Link>
        </div>
      </div>
    </div>
  );
}
