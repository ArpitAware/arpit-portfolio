import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

/**
 * Large "featured product" card: copy on one side, a live-looking product
 * surface on the other, alternating sides down the page. The whole body is
 * the case-study trigger; the source link sits outside it so both stay real
 * controls.
 */
export default function FeaturedCard({ project, index, flip = false, delay = 0, onOpen }) {
  return (
    <Reveal
      as="article"
      className={`feat${flip ? ' feat--flip' : ''}`}
      delay={delay}
      style={{ '--c': project.accent }}
    >
      <button
        type="button"
        className="feat__main"
        onClick={() => onOpen(project)}
        aria-label={`Open case study: ${project.title}`}
      >
        <span className="feat__copy">
          <span className="feat__meta">
            <span className="feat__num">{project.num}</span>
            {project.badges.map((badge) => (
              <span
                key={badge}
                className={`tag${badge === 'Featured' || badge === 'Professional' ? ' tag--accent' : ''}`}
              >
                {badge}
              </span>
            ))}
          </span>

          <span className="feat__title">{project.title}</span>
          <span className="feat__desc">{project.desc}</span>

          <span className="feat__stack">
            {project.stack.slice(0, 5).map((tech) => (
              <span className="tag" key={tech}>
                {tech}
              </span>
            ))}
          </span>

          <span className="feat__cta" aria-hidden="true">
            Read the case study
            <ArrowUpRight />
          </span>
        </span>

        <span className="feat__visual">
          <ProjectVisual project={project} />
        </span>
      </button>

      <div className="feat__foot">
        <span className="feat__count">
          {String(index + 1).padStart(2, '0')} / 05
        </span>
        {project.confidential ? (
          <span className="card__repo card__repo--locked">Source private · client NDA</span>
        ) : (
          <a className="card__repo" href={project.github} target="_blank" rel="noreferrer noopener">
            Code<span className="sr-only"> for {project.title}</span> ↗
          </a>
        )}
      </div>
    </Reveal>
  );
}
