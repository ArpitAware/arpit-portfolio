import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import LiveConsole from './LiveConsole';
import VectorGlobe from './VectorGlobe';
import { PROFILE } from '../data/profile';
import { useLocalTime, prefersReducedMotion } from '../hooks/useLocalTime';

function RoleSwapper({ roles }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setIndex((value) => (value + 1) % roles.length), 3200);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className="role-swap" aria-hidden="true">
      {roles.map((role, i) => (
        <span key={role} data-active={i === index}>
          {role}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const time = useLocalTime(PROFILE.timezone);

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <VectorGlobe />

      <div className="container hero__inner">
        <div className="hero__left">
          <span className="live">
            <span className="live__dot" aria-hidden="true" />
            {PROFILE.availability}
          </span>

          <h1 className="hero__name">
            <span>Arpit</span>
            <span>
              <em>Aware</em>
            </span>
          </h1>

          <p className="hero__role">
            <RoleSwapper roles={PROFILE.roles} />
            <span className="sr-only">
              AI engineer specialising in RAG systems, agentic workflows and LLM backends.
            </span>
          </p>

          <p className="hero__lede">
            Production generative AI — <strong>retrieval, agents and the backends</strong> that
            make them reliable. Built to be measured, not demoed.
          </p>

          <div className="hero__actions">
            <Link to="/#work" className="btn btn--primary">
              See the work
              <ArrowDownRight className="btn__icon" aria-hidden="true" />
            </Link>
            <Link to="/#showcase" className="btn btn--ghost">
              How it works
              <ArrowUpRight className="btn__icon btn__icon--slide" aria-hidden="true" />
            </Link>
          </div>

          <dl className="hero__meta">
            <div>
              <dt className="meta__k">Based in</dt>
              <dd className="meta__v">
                <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
                {PROFILE.location}
              </dd>
            </div>
            <div>
              <dt className="meta__k">Local time</dt>
              <dd className="meta__v">
                {time} IST<span className="sr-only"> (India Standard Time)</span>
              </dd>
            </div>
            <div>
              <dt className="meta__k">Mobility</dt>
              <dd className="meta__v">{PROFILE.relocation}</dd>
            </div>
          </dl>
        </div>

        <div className="hero__right">
          <LiveConsole />
        </div>

        <div className="hero__stats">
          {PROFILE.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <div className="stat__v">
                {stat.value}
                {stat.suffix === '%' ? <em>%</em> : stat.suffix}
              </div>
              <div className="stat__k">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
