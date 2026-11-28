import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import ProjectDialog from '../components/ProjectDialog';
import Services from '../components/Services';
import { FILTERS, PROJECTS } from '../data/projects';

const VALID = new Set(FILTERS.map((filter) => filter.key));

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState(null);

  const requested = params.get('tag') ?? 'all';
  const active = VALID.has(requested) ? requested : 'all';

  const visible =
    active === 'all' ? PROJECTS : PROJECTS.filter((project) => project.tags.includes(active));

  const setFilter = (key) => {
    setParams(key === 'all' ? {} : { tag: key }, { replace: true });
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft aria-hidden="true" />
            Back home
          </Link>
          <h1 className="page-head__title">
            Things I’ve <em>built</em>
          </h1>
          <p className="page-head__lede">
            {PROJECTS.length} projects across production AI, full-stack products and interface
            work. Filter by the kind of problem, then open a case study.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="filters">
            <div className="filters__list" role="group" aria-label="Filter projects">
              {FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  className={`filter${active === filter.key ? ' is-active' : ''}`}
                  aria-pressed={active === filter.key}
                  onClick={() => setFilter(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <p className="filters__count" aria-live="polite">
              Showing <b>{visible.length}</b> of {PROJECTS.length}
            </p>
          </div>

          {visible.length ? (
            <div className="work-grid">
              {visible.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  delay={(index % 2) * 80}
                  onOpen={setSelected}
                />
              ))}
            </div>
          ) : (
            <p className="empty">No projects in this category yet.</p>
          )}
        </div>
      </section>

      <Services eyebrow="Services" />

      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
