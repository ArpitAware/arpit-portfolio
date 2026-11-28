import { ArrowUpRight } from 'lucide-react';
import Icon from './Icon';
import Reveal from './Reveal';
import { PROFILE, SERVICES } from '../data/profile';

export default function Services({ eyebrow = '03 — Freelance & contract' }) {
  return (
    <section id="services" className="section svc-section">
      <div className="svc-section__glow" aria-hidden="true" />

      <div className="container">
        <div className="svc-head">
          <div className="svc-head__left">
            <Reveal as="p" className="eyebrow">
              {eyebrow}
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              Build with <em className="accent">me</em>
            </Reveal>
          </div>
          <Reveal as="p" className="svc-head__lede" delay={120}>
            Six ways I plug in — a retrieval fix, an agent that has to earn trust, or the whole
            product built end to end. Available for full-time roles as well; scope changes, the
            standard doesn’t.
          </Reveal>
        </div>

        <div className="svc-list">
          {SERVICES.map((service, index) => (
            <Reveal className="svc" key={service.num} delay={(index % 3) * 60}>
              <span className="svc__num">{service.num}</span>
              <span className="svc__icon">
                <Icon name={service.icon} size={15} />
              </span>
              <div className="svc__copy">
                <h3 className="svc__title">{service.title}</h3>
                <p className="svc__desc">{service.desc}</p>
              </div>
              <div className="svc__tags">
                {service.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="svc-cta" delay={80}>
          <p className="svc-cta__k">Not sure which one you need?</p>
          <a className="svc-cta__link" href={`mailto:${PROFILE.email}`}>
            Describe the problem — I’ll scope it
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
