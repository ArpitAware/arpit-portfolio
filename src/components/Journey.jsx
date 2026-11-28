import Reveal from './Reveal';
import { TIMELINE, VALUES } from '../data/profile';

export default function Journey() {
  return (
    <section id="journey" className="section section--alt">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">
            07 — Background
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            The road <em className="accent">so far</em>
          </Reveal>
        </div>

        <div className="journey__grid">
          <div className="timeline">
            {TIMELINE.map((item, index) => (
              <Reveal as="article" className="tl" key={item.title} delay={index * 80}>
                <p className="tl__date">{item.date}</p>
                <h3 className="tl__title">{item.title}</h3>
                <p className="tl__org">{item.org}</p>
                {item.desc && <p className="tl__desc">{item.desc}</p>}
                {item.points && (
                  <ul className="tl__list">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal className="values" delay={120}>
            {VALUES.map((value) => (
              <div className="value" key={value.title}>
                <h3 className="value__title">{value.title}</h3>
                <p className="value__desc">{value.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
