import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectVisual from '../components/ProjectVisual';
import NotFound from './NotFound';
import usePageMeta from '../hooks/usePageMeta';
import { PROJECTS } from '../data/projects';

export default function Project() {
  const { id } = useParams();
  const index = PROJECTS.findIndex((project) => project.id === id);
  const project = PROJECTS[index];

  usePageMeta({
    title: project ? `${project.title} — Case study · Arpit Aware` : 'Case study not found · Arpit Aware',
    description: project
      ? project.desc
      : 'This case study does not exist. Browse every project Arpit Aware has shipped.',
    path: project ? `/work/${project.id}` : '/',
  });

  if (!project) return <NotFound />;

  const previous = index > 0 ? PROJECTS[index - 1] : null;
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <article className="cs" style={{ '--c': project.accent }}>
      <div className="cs__glow" aria-hidden="true" />

      <header className="cs__head">
        <div className="container">
          <Link to="/projects" className="back-link">
            <ArrowLeft aria-hidden="true" />
            All projects
          </Link>

          <p className="cs__eyebrow">
            <span className="cs__num">{project.num}</span>
            Case study — {project.label}
          </p>

          <h1 className="cs__title">{project.title}</h1>
          <p className="cs__lede">{project.desc}</p>

          <div className="cs__meta">
            {project.badges.map((badge) => (
              <span
                key={badge}
                className={`tag${badge === 'Featured' || badge === 'Professional' ? ' tag--accent' : ''}`}
              >
                {badge}
              </span>
            ))}
            {project.confidential ? <span className="tag">Client NDA</span> : null}
          </div>
        </div>
      </header>

      <div className="container">
        <div className="cs__visual">
          <ProjectVisual project={project} />
        </div>

        <div className="cs__grid">
          <div className="cs__main">
            <section className="cs__block">
              <h2 className="cs__h">Overview</h2>
              <p className="cs__p">{project.fullDesc}</p>
            </section>

            <section className="cs__block">
              <h2 className="cs__h">What I built</h2>
              <ul className="cs__list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section className="cs__block">
              <h2 className="cs__h">Stack</h2>
              <div className="cs__tags">
                {project.stack.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="cs__block">
              <h2 className="cs__h">Source</h2>
              {project.confidential ? (
                <p className="cs__note">
                  This was built for a client under confidentiality, so the code stays private. I’m
                  happy to walk through the architecture and the design decisions on a call.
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
            </section>
          </div>

          <aside className="cs__aside">
            <dl className="cs__facts">
              <div className="cs__fact">
                <dt>Project</dt>
                <dd>
                  {project.num} / {String(PROJECTS.length).padStart(2, '0')}
                </dd>
              </div>
              <div className="cs__fact">
                <dt>Kind</dt>
                <dd>{project.label}</dd>
              </div>
              <div className="cs__fact">
                <dt>Focus</dt>
                <dd>{project.badges.join(' · ')}</dd>
              </div>
              <div className="cs__fact">
                <dt>Source</dt>
                <dd>{project.confidential ? 'Private — client NDA' : 'Public on GitHub'}</dd>
              </div>
            </dl>

            <div className="cs__actions">
              <Link to="/#contact" className="btn btn--primary btn--sm">
                Talk about this build
                <ArrowRight className="btn__icon" aria-hidden="true" />
              </Link>
              <Link to="/projects" className="btn btn--ghost btn--sm">
                All projects
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <nav className="cs__pager container" aria-label="More case studies">
        {previous ? (
          <Link to={`/work/${previous.id}`} className="cs__pagerlink cs__pagerlink--prev">
            <span className="cs__pagerk">
              <ArrowLeft aria-hidden="true" />
              Previous
            </span>
            <span className="cs__pagert">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/work/${next.id}`} className="cs__pagerlink cs__pagerlink--next">
            <span className="cs__pagerk">
              Next
              <ArrowRight aria-hidden="true" />
            </span>
            <span className="cs__pagert">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
