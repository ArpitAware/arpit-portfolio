import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';

const FOCUSABLE = 'a[href], button:not([disabled])';

export default function ProjectDialog({ project, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    panelRef.current?.querySelector(FOCUSABLE)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const items = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="dialog"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dialog-${project.id}`}
      >
        <div className="dialog__head">
          <div>
            <div className="card__badges" style={{ marginBottom: '0.6rem' }}>
              {project.badges.map((badge) => (
                <span className="tag" key={badge}>
                  {badge}
                </span>
              ))}
            </div>
            <h2 className="dialog__title" id={`dialog-${project.id}`}>
              {project.title}
            </h2>
          </div>
          <button type="button" className="dialog__close" onClick={onClose} aria-label="Close">
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="dialog__body">
          <p className="dialog__desc">{project.fullDesc}</p>

          <div>
            <h3 className="dialog__label">What I built</h3>
            <ul className="dialog__list" style={{ marginTop: '0.7rem' }}>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="dialog__label">Stack</h3>
            <div className="dialog__tags" style={{ marginTop: '0.7rem' }}>
              {project.stack.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="dialog__actions">
            {project.confidential ? (
              <p className="dialog__note">
                Source code is not public — this was built for a client under
                confidentiality. I’m happy to walk through the architecture and design decisions
                in a call.
              </p>
            ) : (
              <a
                className="btn btn--primary btn--sm"
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                View on GitHub
                <ArrowUpRight className="btn__icon" aria-hidden="true" />
              </a>
            )}
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
