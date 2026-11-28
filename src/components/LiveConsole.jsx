import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useLocalTime';

const SCRIPT = {
  query: 'Why did retrieval quality drop for tenant acme?',
  steps: [
    ['Parse + expand query', '2ms'],
    ['Hybrid retrieval · semantic + BM25', '38ms'],
    ['Rerank top 24 chunks', '12ms'],
    ['Generate grounded answer', '410ms'],
  ],
  answer:
    'Chunk overlap was dropped in the v2 indexer, so sentences that straddled a boundary never made it into a vector. Restoring 15% overlap lifted recall@10 from 0.61 to 0.87.',
  cites: ['rag/indexer.py', 'eval/recall.md', 'tenant:acme'],
};

export default function LiveConsole() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(() => (reduced ? 6 : 0));
  const [queryChars, setQueryChars] = useState(() => (reduced ? SCRIPT.query.length : 0));
  const [answerChars, setAnswerChars] = useState(() => (reduced ? SCRIPT.answer.length : 0));

  useEffect(() => {
    if (reduced) return;

    let timer;

    if (phase === 0) {
      if (queryChars < SCRIPT.query.length) {
        timer = setTimeout(() => setQueryChars((count) => count + 1), 28);
      } else {
        timer = setTimeout(() => setPhase(1), 520);
      }
    } else if (phase >= 1 && phase <= 3) {
      timer = setTimeout(() => setPhase((value) => value + 1), 640);
    } else if (phase === 4) {
      timer = setTimeout(() => setPhase(5), 520);
    } else if (phase === 5) {
      if (answerChars < SCRIPT.answer.length) {
        timer = setTimeout(() => setAnswerChars((count) => count + 2), 20);
      } else {
        timer = setTimeout(() => setPhase(6), 400);
      }
    } else if (phase === 6) {
      timer = setTimeout(() => {
        setPhase(0);
        setQueryChars(0);
        setAnswerChars(0);
      }, 5200);
    }

    return () => clearTimeout(timer);
  }, [phase, queryChars, answerChars, reduced]);

  const stepState = (index) => {
    const step = index + 1;
    if (phase >= 5 || phase > step) return 'done';
    if (phase === step) return 'active';
    return 'pending';
  };

  return (
    <div
      className="console"
      role="img"
      aria-label="Illustration: a retrieval-augmented query moving through parsing, hybrid retrieval, reranking and generation, returning a cited answer."
    >
      <div className="console__inner" aria-hidden="true">
        <div className="console__bar">
          <span className="console__dots">
            <i />
            <i />
            <i />
          </span>
          rag pipeline
          <span className="console__title">live</span>
        </div>

        <div className="console__body">
          <p className="query">
            <span className="query__prompt">›</span>
            <span>
              {SCRIPT.query.slice(0, queryChars)}
              {queryChars < SCRIPT.query.length && <span className="caret" />}
            </span>
          </p>

          <ol className="steps">
            {SCRIPT.steps.map(([label, meta], index) => (
              <li className="step-line" data-state={stepState(index)} key={label}>
                <span className="step-line__dot" />
                {label}
                <span className="step-line__meta">{stepState(index) === 'pending' ? '' : meta}</span>
              </li>
            ))}
          </ol>

          {phase >= 5 && (
            <p className="answer">
              {SCRIPT.answer.slice(0, answerChars)}
              {answerChars < SCRIPT.answer.length && <span className="caret" />}
            </p>
          )}

          {answerChars >= SCRIPT.answer.length && phase >= 6 && (
            <div className="cites">
              {SCRIPT.cites.map((cite) => (
                <span className="cite" key={cite}>
                  {cite}
                </span>
              ))}
            </div>
          )}

          <p className="console__prompt">
            <span className="query__prompt">›</span>
            <span className="console__ghost">ask a follow-up</span>
            <span className="caret" />
          </p>
        </div>
      </div>
    </div>
  );
}
