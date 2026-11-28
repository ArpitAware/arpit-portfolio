import Reveal from './Reveal';
import { PROCESS } from '../data/profile';

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">
            06 — Approach
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            How the work <em className="accent">gets done</em>
          </Reveal>
        </div>

        <div className="steps">
          {PROCESS.map((step, index) => (
            <Reveal className="step" key={step.n} delay={index * 70}>
              <span className="step__num">{step.n}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__desc">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
