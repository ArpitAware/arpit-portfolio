import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { NAV, PROFILE } from '../data/profile';
import { prefersReducedMotion } from '../hooks/useLocalTime';

export default function Footer() {
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="nav__mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span>
            Arpit Aware — AI engineer. Built with React,{" "}
            <span className="serif">shipped with care</span>.
          </span>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((item) => (
            <Link key={item.id} to={`/#${item.id}`}>
              {item.label}
            </Link>
          ))}
          <Link to="/projects">All projects</Link>
        </nav>

        <div className="footer__meta">
          <span>© {new Date().getFullYear()}</span>
          <button type="button" className="totop" onClick={toTop} aria-label="Back to top">
            <ArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
