import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useLocalTime';

const LINES = [
  ['Priya', 'We need the retrieval eval rerun before Friday.'],
  ['Arpit', 'Agreed — recall dropped after the indexer change.'],
  ['Priya', 'Can you own the chunk-overlap fix?'],
  ['Arpit', 'Yes. I will ship it with the report.'],
];

const BARS = [38, 64, 22, 78, 46, 92, 30, 70, 54, 84, 26, 60, 44, 96, 34, 68, 50, 80];

export default function TranscriptDemo() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(() => (reduced ? LINES.length : 1));

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setCount((value) => (value >= LINES.length ? 1 : value + 1)), 1900);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div>
      <div className="wave" aria-hidden="true">
        {BARS.map((height, index) => (
          <span
            className="wave__bar"
            key={index}
            style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }}
          />
        ))}
      </div>

      <div className="transcript">
        {LINES.slice(0, count).map(([speaker, text]) => (
          <p className="tr-line" key={text}>
            <span className="tr-speaker">{speaker}</span>
            <span>{text}</span>
          </p>
        ))}
      </div>

      {count >= LINES.length && (
        <div className="tr-summary">
          <b>Summary · 3 action items</b>
          Rerun the retrieval eval Friday. Arpit owns the chunk-overlap fix and attaches the
          recall report. Owner: Arpit · due Friday.
        </div>
      )}
    </div>
  );
}
