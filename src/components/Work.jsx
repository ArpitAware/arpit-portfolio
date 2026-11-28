import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectDialog from './ProjectDialog';
import Reveal from './Reveal';
import { PROJECTS } from '../data/projects';

export default function Work() {
  const [selected, setSelected] = useState(null);
  const featured = PROJECTS.slice(0, 5);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="work__head">
          <div className="section__head">
            <Reveal as="p" className="eyebrow">
              03 — Selected work
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              Five systems, <em className="accent">shipped</em>
            </Reveal>
            <Reveal as="p" className="lede" delay={120}>
              From a multi-tenant enterprise assistant to real-time transcription and
              multimodal assessment. Open a case study for the architecture.
            </Reveal>
          </div>
          <Reveal delay={160}>
            <Link to="/projects" className="btn btn--ghost btn--sm">
              All {PROJECTS.length} projects
              <ArrowRight className="btn__icon btn__icon--slide" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="work-grid">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              wide={index === 0}
              delay={index * 70}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
