import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useLocalTime';

const ANSWER =
  'Hybrid retrieval brought recall@10 to 0.87 on the enterprise corpus. Semantic chunking with 15% overlap recovered the boundary cases, and reranking pushed the first correct chunk into the top 3 for 91% of queries.';

const SOURCES = ['rag/chunker.py', 'eval/recall@10', 'tenant:acme'];

export default function ChatDemo() {
  const reduced = useReducedMotion();
  const [chars, setChars] = useState(() => (reduced ? ANSWER.length : 0));
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduced || chars >= ANSWER.length) return;
    const id = setTimeout(() => setChars((count) => count + 2), 22);
    return () => clearTimeout(id);
  }, [chars, run, reduced]);

  const streaming = chars < ANSWER.length;

  return (
    <div className="chat">
      <div className="chat__row chat__row--user">
        <span className="chat__ava" aria-hidden="true">
          you
        </span>
        <p className="chat__bubble">Why is retrieval missing the contract clauses?</p>
      </div>

      <div className="chat__row chat__row--assistant">
        <span className="chat__ava" aria-hidden="true">
          ai
        </span>
        <p className="chat__bubble">
          {ANSWER.slice(0, chars)}
          {streaming && <span className="caret" />}
        </p>
      </div>

      {!streaming && (
        <div className="cites" aria-hidden="true">
          {SOURCES.map((source) => (
            <span className="cite" key={source}>
              {source}
            </span>
          ))}
        </div>
      )}

      <div className="chat__input">
        <span aria-hidden="true">Ask the corpus…</span>
        <button
          type="button"
          className="chat__send"
          disabled={streaming}
          onClick={() => {
            setChars(0);
            setRun((value) => value + 1);
          }}
        >
          Run again
          <ArrowUp size={12} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
