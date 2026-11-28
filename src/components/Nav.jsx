import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV, PROFILE } from '../data/profile';
import useTheme from '../hooks/useTheme';

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const closeRef = useRef(null);
  const toggleRef = useRef(null);
  const current = pathname === '/' ? active : '';
  const { theme, toggle: toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== '/') return;

    const sections = NAV.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Mobile sheet: scroll lock, escape, focus handling.
  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <Link to="/" className="nav__logo" aria-label="Arpit Aware — home">
            <span className="nav__wordmark" aria-hidden="true">
              Arpit Aware<i>.</i>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Page sections">
            {NAV.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className={`nav__link${current === item.id ? ' is-active' : ''}`}
                aria-current={current === item.id ? 'true' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__theme"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? (
                <Moon size={14} aria-hidden="true" />
              ) : (
                <Sun size={14} aria-hidden="true" />
              )}
            </button>
            <Link
              to="/projects"
              className={`nav__link nav__all${pathname === '/projects' ? ' is-active' : ''}`}
            >
              All projects
            </Link>
            <Link to="/#contact" className="btn btn--primary btn--sm">
              Hire me
              <ArrowUpRight className="btn__icon" aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="nav__toggle"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`menu${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={open ? undefined : true}
      >
        <button
          ref={closeRef}
          type="button"
          className="menu__close"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <X size={18} aria-hidden="true" />
        </button>

        <nav aria-label="Mobile sections">
          {NAV.map((item, index) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className="menu__link"
              onClick={() => setOpen(false)}
            >
              <span className="menu__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.label}
            </Link>
          ))}
          <Link to="/projects" className="menu__link" onClick={() => setOpen(false)}>
            <span className="menu__index" aria-hidden="true">
              {String(NAV.length + 1).padStart(2, '0')}
            </span>
            Projects
          </Link>
        </nav>

        <div className="menu__foot">
          <a href={`mailto:${PROFILE.email}`} className="tag">
            {PROFILE.email}
          </a>
          <a href={PROFILE.github} className="tag" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin} className="tag" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </>
  );
}
