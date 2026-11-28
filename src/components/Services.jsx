import Icon from './Icon';
import Reveal from './Reveal';
import { SERVICES } from '../data/profile';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">
            08 — Services
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            Build with <em className="accent">me</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            Engagement shapes vary — a retrieval fix, a backend build or a full product.
            The standard of work does not.
          </Reveal>
        </div>

        <div className="services">
          {SERVICES.map((service, index) => (
            <Reveal className="service" key={service.num} delay={(index % 2) * 70}>
              <div className="service__top">
                <span className="service__icon">
                  <Icon name={service.icon} size={16} />
                </span>
                <span className="service__num">{service.num}</span>
              </div>
              <h3 className="service__title">{service.title}</h3>
              <p className="service__desc">{service.desc}</p>
              <div className="service__tags">
                {service.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
