import { MARQUEE } from '../data/profile';

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy} aria-hidden={copy === 1}>
            {MARQUEE.map((item) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
