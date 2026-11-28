import Reveal from './Reveal';
import { PROFILE } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section band">
      <div className="container about__grid">
        <div>
          <Reveal as="p" className="eyebrow">
            04 — About
          </Reveal>

          <Reveal as="p" className="about__statement" delay={60} style={{ marginTop: '1.25rem' }}>
            I build AI systems that hold up <em>outside the demo</em> — retrieval that finds the
            right chunk, pipelines that can be measured, backends that stay fast under load.
          </Reveal>

          <div className="about__cols">
            {PROFILE.about.map((paragraph, index) => (
              <Reveal as="p" delay={120 + index * 60} key={paragraph.slice(0, 20)}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal as="dl" className="facts" delay={200}>
            {PROFILE.facts.map(([key, value]) => (
              <div className="fact" key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={100}>
          <figure className="portrait">
            <img
              src="/arpit.webp"
              alt="Arpit Aware"
              width="820"
              height="736"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="portrait__caption">
              <span className="portrait__status">
                <span className="live__dot" aria-hidden="true" />
                Available
              </span>
              <span>Indore · IN</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
