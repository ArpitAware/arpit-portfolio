const BY_ID = {
  'ai-platform': 'console',
  mom: 'transcript',
  assess: 'score',
  neural: 'dashboard',
  'rag-chatbot': 'chat',
  career: 'chat',
  spendwise: 'dashboard',
  resume: 'doc',
  expendify: 'split',
  qr: 'qr',
  protask: 'kanban',
  nexuschat: 'chat',
};

const line = (width, tone = '') => (
  <span className={`mline${tone ? ` mline--${tone}` : ''}`} style={{ width }} />
);

const VARIANTS = {
  console: () => (
    <>
      <div className="mrow">
        <span style={{ color: 'var(--c)' }}>›</span>
        <span>retrieval.query()</span>
      </div>
      {line('88%')}
      {line('64%')}
      {line('76%', 'accent')}
      <div className="mrow" style={{ marginTop: 'auto' }}>
        <span className="mtag">cited</span>
        <span className="mtag">4 sources</span>
      </div>
    </>
  ),

  transcript: () => (
    <>
      <div className="mbars">
        {[38, 64, 22, 78, 46, 92, 30, 70, 54, 84].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      {line('86%')}
      {line('58%')}
      <div className="mrow">
        <span className="mtag">summary</span>
        <span className="mtag">3 actions</span>
      </div>
    </>
  ),

  score: () => (
    <>
      <div className="mrow">
        <span>ats score</span>
        <span style={{ marginLeft: 'auto', color: 'var(--c)' }}>92</span>
      </div>
      {line('92%', 'accent')}
      {line('74%')}
      {line('48%')}
      <div className="mrow" style={{ marginTop: 'auto' }}>
        <span className="mtag">gap: 2</span>
        <span className="mtag">voice</span>
      </div>
    </>
  ),

  dashboard: () => (
    <>
      <div className="mbars">
        {[34, 62, 48, 86, 56, 72].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="mrow">
        <span className="mtag">24 learners</span>
        <span className="mtag">+12%</span>
      </div>
    </>
  ),

  chat: () => (
    <>
      <p className="mbubble">Why is the clause missing?</p>
      <p className="mbubble mbubble--me">Which contract?</p>
      <p className="mbubble mbubble--ai">Found it in 3 chunks.</p>
      <div className="mrow" style={{ marginTop: 'auto' }}>
        <span className="mtag">streaming</span>
      </div>
    </>
  ),

  doc: () => (
    <div className="mdoc">
      {line('70%', 'accent')}
      {line('92%')}
      {line('84%')}
      {line('88%')}
      {line('52%', 'dim')}
    </div>
  ),

  split: () => (
    <>
      {[
        ['Goa trip', '₹ 4,280'],
        ['Flat', '₹ 12,900'],
        ['Settled', '₹ 0'],
      ].map(([label, amount]) => (
        <div className="mrowline" key={label}>
          <span>{label}</span>
          <span style={{ color: 'var(--c)' }}>{amount}</span>
        </div>
      ))}
      <div className="mrow" style={{ marginTop: 'auto' }}>
        <span className="mtag">4 members</span>
      </div>
    </>
  ),

  qr: () => (
    <div className="mrow" style={{ alignItems: 'flex-start', gap: '0.6rem' }}>
      <div className="mgrid" aria-hidden="true">
        {Array.from({ length: 45 }, (_, index) => (
          <i key={index} data-on={(index * 7 + index * index) % 5 < 2 ? '1' : '0'} />
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {line('80%')}
        {line('60%')}
        <span className="mtag">expires 15s</span>
      </div>
    </div>
  ),

  kanban: () => (
    <div className="mcols">
      {[0, 1, 2].map((column) => (
        <div className="mcol" key={column}>
          {Array.from({ length: column === 1 ? 3 : 2 }, (_, index) => (
            <span className="mcard" key={index} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export default function ProjectVisual({ project }) {
  const variant = VARIANTS[BY_ID[project.id]] ?? VARIANTS.console;

  return (
    <div className="mock" aria-hidden="true">
      <div className="mock__chrome">
        <span className="mock__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock__name">{project.label}.app</span>
      </div>
      <div className="mock__body">{variant()}</div>
    </div>
  );
}
