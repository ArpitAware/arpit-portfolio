import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

export default function ProjectCard({ project, wide = false, delay = 0 }) {
  return (
    <Reveal as="article" className={`card${wide ? ' card--wide' : ''}`} delay={delay}>
      <div className="card__thumb" style={{ '--c': project.accent }}>
        <ProjectVisual project={project} />
      </div>

      <div className="card__body">
        <div className="card__badges">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className={`tag${badge === 'Featured' || badge === 'Professional' ? ' tag--accent' : ''}`}
            >
              {badge}
            </span>
          ))}
        </div>

        <h3 className="card__title">{project.title}</h3>
        <p className="card__desc">{project.desc}</p>

        <div className="card__stack">
          {project.stack.slice(0, wide ? 6 : 4).map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="card__foot">
          <Link to={`/work/${project.id}`} className="card__more">
            Case study
            <span className="sr-only">: {project.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
          {project.confidential ? (
            <span className="card__repo card__repo--locked">
              Source private<span className="sr-only"> for {project.title}</span> · client NDA
            </span>
          ) : (
            <a
              className="card__repo"
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              Code<span className="sr-only"> for {project.title}</span> ↗
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}
