import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useLocalTime';

const NODES = [
  { id: 'query', label: 'query', x: 8, y: 110, w: 90 },
  { id: 'router', label: 'router', x: 126, y: 110, w: 74 },
  { id: 'semantic', label: 'semantic', x: 228, y: 50, w: 104 },
  { id: 'bm25', label: 'bm25', x: 228, y: 170, w: 104 },
  { id: 'rerank', label: 'rerank', x: 360, y: 110, w: 78 },
  { id: 'llm', label: 'answer', x: 466, y: 110, w: 126 },
];

const EDGES = [
  { id: 'e1', d: 'M98,130 H126', group: 1 },
  { id: 'e2', d: 'M200,130 H214 V70 H228', group: 2 },
  { id: 'e3', d: 'M200,130 H214 V190 H228', group: 2 },
  { id: 'e4', d: 'M332,70 H346 V130 H360', group: 3 },
  { id: 'e5', d: 'M332,190 H346 V130 H360', group: 3 },
  { id: 'e6', d: 'M438,130 H466', group: 4 },
];

const STAGE_OF = { query: 0, router: 1, semantic: 2, bm25: 2, rerank: 3, llm: 4 };

export default function PipelineDemo() {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(() => (reduced ? 4 : 0));

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setStage((value) => (value + 1) % 5), 1100);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <svg
      className="pipe"
      viewBox="0 0 600 260"
      role="img"
      aria-label="Pipeline diagram: query, router, semantic and BM25 retrieval, reranking, answer."
    >
      {EDGES.map((edge) => (
        <g key={edge.id}>
          <path className="pipe__edge" d={edge.d} data-on={stage >= edge.group} />
          {stage === edge.group && <path className="pipe__dash" d={edge.d} />}
        </g>
      ))}

      {NODES.map((node) => (
        <g className="pipe__node" key={node.id} data-on={stage >= STAGE_OF[node.id]}>
          <rect x={node.x} y={node.y} width={node.w} height="40" rx="6" />
          <text x={node.x + node.w / 2} y={node.y + 24} textAnchor="middle">
            {node.label}
          </text>
        </g>
      ))}

      <text
        x="300"
        y="248"
        textAnchor="middle"
        fill="#6c6f6a"
        fontFamily="DM Mono, monospace"
        fontSize="8"
        letterSpacing="1.4"
      >
        TWO-STAGE HYBRID RETRIEVAL
      </text>
    </svg>
  );
}
