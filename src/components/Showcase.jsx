import { useState } from 'react';
import Reveal from './Reveal';
import ChatDemo from './demos/ChatDemo';
import PipelineDemo from './demos/PipelineDemo';
import TranscriptDemo from './demos/TranscriptDemo';

const DEMOS = [
  {
    id: 'retrieval',
    label: 'Retrieval-augmented answers',
    desc: 'Hybrid retrieval, reranking and cited responses over your own corpus.',
    file: 'rag/answer.tsx',
    render: () => <ChatDemo />,
  },
  {
    id: 'pipeline',
    label: 'Multi-stage pipelines',
    desc: 'Semantic and lexical search fused, reranked and evaluated end to end.',
    file: 'pipeline/graph.py',
    render: () => <PipelineDemo />,
  },
  {
    id: 'speech',
    label: 'Speech to structured notes',
    desc: 'Streaming transcription that resolves into summaries and action items.',
    file: 'meeting/live.tsx',
    render: () => <TranscriptDemo />,
  },
];

export default function Showcase() {
  const [active, setActive] = useState(DEMOS[0].id);
  const demo = DEMOS.find((item) => item.id === active);

  return (
    <section id="showcase" className="section section--alt">
      <div className="container">
        <div className="section__head section__head--wide">
          <Reveal as="p" className="eyebrow">
            02 — In production
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            What I <em className="accent">build</em>
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            Answers users can trust: grounded retrieval, measurable pipelines and a clean handoff
            to a human. Three patterns I ship in production — running here on sample data.
          </Reveal>
        </div>

        <div className="showcase__grid">
          <div className="tabs" role="tablist" aria-label="Capability demos">
            {DEMOS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={active === item.id}
                aria-controls={`panel-${item.id}`}
                className="tab"
                onClick={() => setActive(item.id)}
              >
                <span className="tab__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="tab__title">{item.label}</span>
                  <span className="tab__desc">{item.desc}</span>
                </span>
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`panel-${demo.id}`}
            aria-labelledby={`tab-${demo.id}`}
            key={demo.id}
          >
            <div className="frame">
              <div className="frame__bar">
                <span className="console__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="frame__name">{demo.file}</span>
                <span className="frame__tag">preview</span>
              </div>
              <div className="frame__body">{demo.render()}</div>
            </div>
            <p className="demo-note">
              Illustrative interface, static sample data — not a live model call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
