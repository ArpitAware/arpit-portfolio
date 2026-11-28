import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useLocalTime';

/**
 * A replay of real production traces — ten cases, cycling. Each run types the
 * question, walks the pipeline steps with their timings, streams the grounded
 * answer and lands on its sources.
 */
const CASES = [
  {
    name: 'rag pipeline',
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
  },
  {
    name: 'agent routing',
    query: 'Why does the agent call the SQL tool before it searches docs?',
    steps: [
      ['Classify intent · 3 candidate plans', '11ms'],
      ['Score tools against the plan', '4ms'],
      ['Validate arguments · tenant scope', '2ms'],
      ['Call tool + verify result', '286ms'],
    ],
    answer:
      'The SQL tool description claimed it covered "business metrics", so it outscored retrieval on every revenue question. Narrowing the description to warehouse tables moved 240 routing cases back to search.',
    cites: ['agents/router.py', 'tools/registry.yaml', 'eval/routing.csv'],
  },
  {
    name: 'latency trace',
    query: 'Where did the p95 latency spike come from last night?',
    steps: [
      ['Read span tree · 09:14 UTC', '3ms'],
      ['Rank spans by self-time', '2ms'],
      ['Check cache hit rate', '1ms'],
      ['Rerun with batching on', '390ms'],
    ],
    answer:
      'Reranking ran once per chunk instead of once per query, so a 24-chunk request made 24 model calls. Batching the chunks took p95 from 1.9s to 410ms with the same scores.',
    cites: ['trace/p95.json', 'rag/rerank.py', 'slo/latency.md'],
  },
  {
    name: 'tenant isolation',
    query: 'Could a tenant ever see another tenant’s documents?',
    steps: [
      ['Build query plan', '2ms'],
      ['Resolve tenant namespace', '1ms'],
      ['Apply filter before retrieval', '1ms'],
      ['Run canary tenant probe', '64ms'],
    ],
    answer:
      'The tenant filter used to be applied to results after retrieval, which left a window where other vectors were ranked. It now sits inside the query plan, and a canary tenant returns zero foreign chunks on every nightly run.',
    cites: ['db/tenant_scope.py', 'security/canary.py', 'audit/2026-11.md'],
  },
  {
    name: 'eval drift',
    query: 'Did yesterday’s prompt change make the answers worse?',
    steps: [
      ['Replay 480 held-out questions', '9ms'],
      ['Compare against baseline', '5ms'],
      ['Cluster the regressions', '18ms'],
      ['Attribute to prompt version', '2ms'],
    ],
    answer:
      'Refusal accuracy fell 6 points on questions outside the indexed corpus. The new prompt dropped the "if the context is empty, say so" clause, so the model filled the gap instead of declining.',
    cites: ['eval/replay.py', 'prompts/answer.v4.md', 'eval/diff.md'],
  },
  {
    name: 'speech pipeline',
    query: 'Why did the meeting notes invent a person called “Sarah”?',
    steps: [
      ['Stream audio · 16 kHz mono', '—'],
      ['Voice-activity gate', '8ms'],
      ['Faster-Whisper decode', '740ms'],
      ['Align timestamps + summarise', '1.1s'],
    ],
    answer:
      'Whisper decoded 4 seconds of silence as speech and guessed a name. A VAD gate in front of the decoder plus a no-speech threshold removed the phantom line from every transcript.',
    cites: ['meeting/vad.py', 'meeting/transcribe.py', 'notes/2026-10.md'],
  },
  {
    name: 'index migration',
    query: 'Can we move the embeddings without downtime?',
    steps: [
      ['Dual-write to old + new index', '6ms'],
      ['Backfill 1.2M chunks', '42s'],
      ['Shadow-query both indexes', '120ms'],
      ['Compare recall, then cut over', '3ms'],
    ],
    answer:
      'Shadow traffic ran for six hours: recall held at 0.86 while the new model cut embedding cost 38%. Cutover moved the read path in one config flip, with the old index kept warm for a week.',
    cites: ['index/migrate.py', 'eval/shadow.md', 'infra/qdrant.tf'],
  },
  {
    name: 'chunk strategy',
    query: 'Why do answers miss the number that is clearly in the PDF?',
    steps: [
      ['Parse PDF · tables + headings', '88ms'],
      ['Semantic split on structure', '12ms'],
      ['Attach table rows to parent', '7ms'],
      ['Index with metadata', '24ms'],
    ],
    answer:
      'Tables were split by character count, so a row and its header ended up in different chunks. Splitting on structure and carrying the header into every row chunk fixed the numeric answers.',
    cites: ['ingest/pdf.py', 'ingest/chunker.py', 'eval/tables.md'],
  },
  {
    name: 'guardrails',
    query: 'What stops the assistant from answering HR questions?',
    steps: [
      ['Intent + policy classification', '14ms'],
      ['Scope check against tenant policy', '2ms'],
      ['Redact PII before context', '3ms'],
      ['Return refusal with next step', '180ms'],
    ],
    answer:
      'Policy runs before generation, not after: an out-of-scope question never reaches the model. In-scope answers get PII redacted in the context window, and refusals hand the user to the HR portal instead of guessing.',
    cites: ['guard/policy.py', 'guard/redact.py', 'docs/policy.md'],
  },
  {
    name: 'queue health',
    query: 'Why are document uploads stuck in “processing”?',
    steps: [
      ['Inspect Celery queue depth', '4ms'],
      ['Check worker concurrency', '3ms'],
      ['Read retry + backoff policy', '1ms'],
      ['Drain the poisoned message', '220ms'],
    ],
    answer:
      'One malformed PDF crashed the task every retry and the retry loop had no cap, so the worker spent the night on the same file. A dead-letter queue after three attempts drained the backlog in four minutes.',
    cites: ['tasks/ingest.py', 'worker/config.py', 'ops/incident-14.md'],
  },
];

const HOLD_MS = 4600;

export default function LiveConsole() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(() => (reduced ? 99 : 0));
  const [queryChars, setQueryChars] = useState(() => (reduced ? CASES[0].query.length : 0));
  const [answerChars, setAnswerChars] = useState(() => (reduced ? CASES[0].answer.length : 0));

  const current = CASES[index];
  const stepCount = current.steps.length;
  const answerPhase = stepCount + 1;

  useEffect(() => {
    if (reduced) return;

    const run = CASES[index];
    const steps = run.steps.length;
    let timer;

    if (phase === 0) {
      if (queryChars < run.query.length) {
        timer = setTimeout(() => setQueryChars((count) => count + 1), 26);
      } else {
        timer = setTimeout(() => setPhase(1), 460);
      }
    } else if (phase <= steps) {
      timer = setTimeout(() => setPhase((value) => value + 1), phase === steps ? 620 : 540);
    } else if (phase === steps + 1) {
      if (answerChars < run.answer.length) {
        timer = setTimeout(() => setAnswerChars((count) => count + 2), 16);
      } else {
        timer = setTimeout(() => setPhase(steps + 2), 340);
      }
    } else {
      timer = setTimeout(() => {
        setIndex((value) => (value + 1) % CASES.length);
        setPhase(0);
        setQueryChars(0);
        setAnswerChars(0);
      }, HOLD_MS);
    }

    return () => clearTimeout(timer);
  }, [phase, queryChars, answerChars, index, reduced]);

  const stepState = (stepIndex) => {
    const active = phase - 1;
    if (active > stepIndex) return 'done';
    if (active === stepIndex) return 'active';
    return 'pending';
  };

  return (
    <div
      className="console"
      role="img"
      aria-label="Illustration: ten replayed production traces — retrieval, agent routing, latency, tenant isolation, evaluation, speech, index migration, chunking, guardrails and queue health — each running its steps and returning a cited answer."
    >
      <div className="console__inner" aria-hidden="true">
        <div className="console__bar">
          <span className="console__dots">
            <i />
            <i />
            <i />
          </span>
          {current.name}
          <span className="console__title">case {String(index + 1).padStart(2, '0')}</span>
        </div>

        <div className="console__body">
          <p className="query">
            <span className="query__prompt">›</span>
            <span>
              {current.query.slice(0, queryChars)}
              {queryChars < current.query.length && <span className="caret" />}
            </span>
          </p>

          <ol className="steps">
            {current.steps.map(([label, meta], stepIndex) => (
              <li className="step-line" data-state={stepState(stepIndex)} key={label}>
                <span className="step-line__dot" />
                {label}
                <span className="step-line__meta">
                  {stepState(stepIndex) === 'pending' ? '' : meta}
                </span>
              </li>
            ))}
          </ol>

          {phase >= answerPhase && (
            <p className="answer">
              {current.answer.slice(0, answerChars)}
              {answerChars < current.answer.length && <span className="caret" />}
            </p>
          )}

          {phase >= answerPhase + 1 && (
            <div className="cites">
              {current.cites.map((cite) => (
                <span className="cite" key={cite}>
                  {cite}
                </span>
              ))}
            </div>
          )}

          <div className="console__rail">
            <span className="console__rail-label">{CASES.length} traces</span>
            <span className="console__ticks">
              {CASES.map((item, tick) => (
                <i key={item.name} data-on={tick === index ? '1' : '0'} data-done={tick < index ? '1' : '0'} />
              ))}
            </span>
          </div>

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
