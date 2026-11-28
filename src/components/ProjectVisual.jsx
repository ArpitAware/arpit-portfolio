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

/* a dense product surface: header chrome, three metrics, a list of rows with
   bars, and a status bar. Everything is sized in em so the same markup reads
   at both card scales. */

const Head = ({ title, pill }) => (
  <div className="mhead">
    <span className="mhead__t">{title}</span>
    <span className="mpill">{pill}</span>
  </div>
);

const Tiles = ({ items }) => (
  <div className="mtiles">
    {items.map(([label, value]) => (
      <div className="mtile" key={label}>
        <span>{label}</span>
        <b>{value}</b>
      </div>
    ))}
  </div>
);

const Row = ({ label, value, bar, tone }) => (
  <li className={`mrowx${tone ? ` mrowx--${tone}` : ''}`}>
    <span className="mrowx__t">{label}</span>
    {bar == null ? null : (
      <span className="mbar">
        <i style={{ width: `${bar}%` }} />
      </span>
    )}
    {value ? <span className="mrowx__v">{value}</span> : null}
  </li>
);

const Foot = ({ left, right }) => (
  <div className="mfoot">
    <span>{left}</span>
    <span>{right}</span>
  </div>
);

const VARIANTS = {
  console: () => (
    <>
      <Head title="answers · acme" pill="live" />
      <Tiles
        items={[
          ['recall', '0.94'],
          ['p95', '1.2s'],
          ['tokens', '42.1k'],
        ]}
      />
      <ul className="mlist">
        <Row label="hybrid.retrieve()" bar={88} value="184 ms" />
        <Row label="rerank · bge" bar={64} value="61 ms" />
        <Row label="grounding.check()" bar={76} value="pass" tone="accent" />
        <Row label="answer.stream()" bar={42} value="2 cites" />
      </ul>
      <Foot left="tenant · acme" right="4 sources cited" />
    </>
  ),

  transcript: () => (
    <>
      <Head title="standup-042.wav" pill="rec" />
      <div className="mbars">
        {[38, 64, 22, 78, 46, 92, 30, 70, 54, 84, 26, 60, 88, 42].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <ul className="mlist">
        <li className="mtr">
          <b>00:12</b>
          <span>Budget sign-off moves to Thursday.</span>
        </li>
        <li className="mtr">
          <b>04:38</b>
          <span>Legal needs the draft before EOD.</span>
        </li>
        <li className="mtr">
          <b>11:02</b>
          <span>Ship the beta to two pilot tenants.</span>
        </li>
      </ul>
      <Foot left="faster-whisper · int8" right="4 actions" />
    </>
  ),

  score: () => (
    <>
      <Head title="candidate · #1194" pill="scored" />
      <Tiles
        items={[
          ['overall', '92'],
          ['voice', '88'],
          ['video', '95'],
        ]}
      />
      <ul className="mlist">
        <Row label="résumé → role match" bar={91} value="91%" tone="accent" />
        <Row label="code quality" bar={84} value="84%" />
        <Row label="attention · mediapipe" bar={72} value="72%" />
        <Row label="flags" bar={6} value="none" />
      </ul>
      <Foot left="3 modalities" right="qwen 2.5 · groq" />
    </>
  ),

  dashboard: () => (
    <>
      <Head title="cohort · 2026" pill="live" />
      <Tiles
        items={[
          ['learners', '24'],
          ['done', '92%'],
          ['nps', '+68'],
        ]}
      />
      <div className="mbars">
        {[34, 62, 48, 86, 56, 72, 90, 44, 68, 80].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <ul className="mlist">
        <Row label="DSA · week 6" bar={78} value="19/24" />
        <Row label="system design" bar={54} value="13/24" />
        <Row label="mock interviews" bar={88} value="21/24" />
      </ul>
      <Foot left="updated 2m ago" right="mentor: maya" />
    </>
  ),

  chat: () => (
    <>
      <Head title="#contract-review" pill="streaming" />
      <div className="mchat">
        <p className="mbubble">Which clause is missing?</p>
        <p className="mbubble mbubble--me">Section 4 — indemnity.</p>
        <p className="mbubble mbubble--ai">Found it in 3 chunks of policy.pdf.</p>
      </div>
      <div className="minput">
        <span>Ask across 42 documents</span>
        <em>⌘K</em>
      </div>
      <Foot left="2 sources · 0.9s" right="pgvector · 4o-mini" />
    </>
  ),

  doc: () => (
    <>
      <Head title="resume_v7.pdf" pill="parsed" />
      <Tiles
        items={[
          ['match', '91%'],
          ['sections', '6'],
          ['skills', '24'],
        ]}
      />
      <ul className="mlist">
        <Row label="experience · 3 roles" value="ok" tone="accent" />
        <Row label="projects · 5" value="ok" tone="accent" />
        <Row label="skills matched" bar={86} value="24/28" />
        <Row label="gaps" bar={12} value="2" />
      </ul>
      <Foot left="sentence-transformers" right="role: ai engineer" />
    </>
  ),

  split: () => (
    <>
      <Head title="goa trip · 4 members" pill="settled" />
      <Tiles
        items={[
          ['spent', '₹18.4k'],
          ['each', '₹4.6k'],
          ['owed', '₹0'],
        ]}
      />
      <ul className="mlist">
        <Row label="Ravi · dinner" value="₹4,280" />
        <Row label="Aarav · stay" value="₹12,900" />
        <Row label="Megha · cab" value="₹1,240" />
        <Row label="settled" value="0 pending" tone="accent" />
      </ul>
      <Foot left="upi · settled" right="last sync 2m" />
    </>
  ),

  qr: () => (
    <>
      <Head title="link · /t/9f2a" pill="live" />
      <div className="msplit">
        <div className="mgrid" aria-hidden="true">
          {Array.from({ length: 63 }, (_, index) => (
            <i key={index} data-on={(index * 7 + index * index) % 5 < 2 ? '1' : '0'} />
          ))}
        </div>
        <div className="msplit__col">
          {line('78%')}
          {line('56%')}
          <ul className="mlist">
            <Row label="scans" bar={62} value="128" />
            <Row label="expiry" value="15s" />
          </ul>
        </div>
      </div>
      <Foot left="short link · analytics" right="signed payload" />
    </>
  ),

  kanban: () => (
    <>
      <Head title="sprint 14" pill="3 lanes" />
      <div className="mcols">
        {[
          ['todo', ['Auth refresh', 'Rate limits']],
          ['doing', ['Streaming API', 'Eval harness', 'Docs']],
          ['done', ['Tenant schema', 'Retry queue']],
        ].map(([lane, cards]) => (
          <div className="mcol" key={lane}>
            <span className="mcol__k">{lane}</span>
            {cards.map((card) => (
              <span className="mcard" key={card}>
                <span className="mcard__t">{card}</span>
                <span className="mcard__m">#{cards.length * 4} · api</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <Foot left="6 open" right="2 done this week" />
    </>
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
      <div className="mock__body">
        <div className="mapp">
          <div className="mrail">
            <i data-on="1" />
            <i />
            <i />
            <i />
            <span className="mrail__sp" />
            <i />
          </div>
          <div className="mmain">{variant()}</div>
        </div>
      </div>
    </div>
  );
}
