import Reveal from './Reveal';
import { STACK } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">
            05 — Stack
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            Tools I reach for <em className="accent">first</em>
          </Reveal>
        </div>

        <div className="stack">
          {STACK.map((column, index) => (
            <Reveal
              as="div"
              className="stack__col"
              key={column.title}
              delay={index * 80}
            >
              <h3>{column.title}</h3>
              <ul>
                {column.items.map((item) => (
                  <li className="stack__item" key={item.name}>
                    {item.name}
                    {item.note && <small>{item.note}</small>}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
