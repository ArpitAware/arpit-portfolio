export const PROFILE = {
  name: 'Arpit Aware',
  initials: 'AA',
  email: 'arpitaware65@gmail.com',
  phone: '+91 96850 54032',
  phoneHref: 'tel:+919685054032',
  location: 'Indore, India',
  timezone: 'Asia/Kolkata',
  relocation: 'Open to relocation',
  availability: 'Open to full-time & freelance work',
  github: 'https://github.com/ArpitAware',
  linkedin: 'https://linkedin.com/in/arpit-aware',
  resume: '/resume.pdf',
  roles: ['AI Engineer', 'RAG Systems', 'Agentic Workflows', 'LLM Backends'],
  statement:
    'I build AI systems that hold up outside the demo — retrieval that finds the right chunk, pipelines that can be measured, backends that stay fast under load.',
  about: [
    'I moved from MERN full-stack into production generative AI. My work sits where retrieval quality, LLM orchestration and backend reliability meet.',
    'At Throughout Technologies I rebuilt a multi-tenant RAG pipeline into a hybrid two-stage design and redesigned query routing and response rephrasing across the whole answer path.',
  ],
  facts: [
    ['Based in', 'Indore, MP'],
    ['Focus', 'RAG · LLMs · FastAPI'],
    ['Currently', 'Software Engineer (AI/GenAI)'],
    ['Education', 'B.Tech CSE, 2021–2025'],
    ['Working style', 'Own it end to end'],
    ['Languages', 'English · Hindi'],
  ],
  stats: [
    { value: 12, suffix: '', label: 'Projects shipped' },
    { value: 7, suffix: ' mo', label: 'In production AI' },
    { value: 3, suffix: '', label: 'AI products in production' },
    { value: 2, suffix: '', label: 'Companies shipped for' },
  ],
};

export const NAV = [
  { id: 'showcase', label: 'Showcase' },
  { id: 'services', label: 'Freelance' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const MARQUEE = [
  'Python',
  'FastAPI',
  'LangGraph',
  'RAG',
  'Qdrant',
  'Pinecone',
  'Whisper',
  'Celery',
  'Redis',
  'SQLAlchemy',
  'Ollama',
  'Groq',
  'React',
  'Next.js',
  'Docker',
  'Agentic AI',
];

export const STACK = [
  {
    title: 'Core engineering',
    items: [
      { name: 'Python', note: 'primary' },
      { name: 'FastAPI' },
      { name: 'SQLAlchemy' },
      { name: 'Pydantic' },
      { name: 'Celery' },
      { name: 'Redis' },
    ],
  },
  {
    title: 'Applied AI',
    items: [
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'RAG pipelines', note: 'core' },
      { name: 'Prompt + evals' },
      { name: 'Whisper / Faster-Whisper' },
      { name: 'OpenAI · Ollama · Groq' },
    ],
  },
  {
    title: 'Product layer',
    items: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'Node.js' },
      { name: 'MongoDB' },
      { name: 'Socket.io' },
      { name: 'Docker' },
    ],
  },
];

export const PROCESS = [
  {
    n: '01',
    title: 'Understand',
    desc: 'Map the user, the data and the constraint before picking a model. Most AI problems are information problems in disguise.',
  },
  {
    n: '02',
    title: 'Design',
    desc: 'Retrieval strategy, chunking, schema and API contracts first. The model is the smallest part of the architecture.',
  },
  {
    n: '03',
    title: 'Build',
    desc: 'Readable services, async where it pays, observability from day one, and no hidden failure modes.',
  },
  {
    n: '04',
    title: 'Evaluate',
    desc: 'Benchmark retrieval and generation, tune latency, then ship. Numbers before opinions.',
  },
];

export const TIMELINE = [
  {
    date: 'May 2026 — Present',
    title: 'Software Engineer (AI/GenAI)',
    org: 'Throughout Technologies Pvt. Ltd.',
    points: [
      'Production Gen AI on Python, FastAPI, LangChain and LangGraph for a multi-tenant enterprise platform',
      'Rebuilt RAG chunking into a hybrid two-stage approach with semantic and overlap strategies',
      'Redesigned query routing and prompt logic so retrieval stays accurate on cold, real-world queries',
      'Shipped an AI minutes-of-meeting system and a multimodal candidate assessment platform',
    ],
  },
  {
    date: 'Jan 2026 — Apr 2026',
    title: 'Python Developer Intern',
    org: 'GrowTech',
    desc: 'Built backend services in Python with FastAPI, and trained on the AI concepts those services now run on.',
  },
  {
    date: '2021 — 2025',
    title: 'B.Tech, Computer Science & Engineering',
    org: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore',
    desc: 'Foundations in DSA, DBMS, operating systems, networks and software engineering.',
  },
];

export const VALUES = [
  { title: 'Systems thinking', desc: 'Retrieval quality, latency and cost are one problem, not three.' },
  { title: 'Ownership', desc: 'From RAG design to deployment and monitoring — no handoffs.' },
  { title: 'Fast learner', desc: 'MERN full-stack to owning production AI systems in under a year.' },
  { title: 'Team habits', desc: 'Git, review, async writing, small reversible changes.' },
];

export const SERVICES = [
  {
    icon: 'search',
    num: '01',
    title: 'RAG & retrieval systems',
    desc: 'Retrieval pipelines with hybrid chunking, vector search over Qdrant or Pinecone, re-ranking and query optimisation.',
    tags: ['LangChain', 'Qdrant', 'Hybrid search'],
  },
  {
    icon: 'workflow',
    num: '02',
    title: 'Agentic workflows',
    desc: 'Multi-step agents with LangGraph: tool use, memory, routing and human-in-the-loop checkpoints.',
    tags: ['LangGraph', 'Tools', 'Memory'],
  },
  {
    icon: 'server',
    num: '03',
    title: 'AI backend engineering',
    desc: 'FastAPI services with async endpoints, Celery queues, Redis caching, SQLAlchemy models and tenant isolation.',
    tags: ['FastAPI', 'Celery', 'Docker'],
  },
  {
    icon: 'audio',
    num: '04',
    title: 'Speech & multimodal',
    desc: 'Transcription with Whisper, video signal analysis with MediaPipe, and streaming audio pipelines.',
    tags: ['Whisper', 'MediaPipe', 'Streaming'],
  },
  {
    icon: 'sparkles',
    num: '05',
    title: 'LLM integration',
    desc: 'OpenAI, Ollama and Groq wired with structured outputs, guardrails and evaluation harnesses.',
    tags: ['OpenAI', 'Ollama', 'Evals'],
  },
  {
    icon: 'layout',
    num: '06',
    title: 'Full-stack product',
    desc: 'React and Next.js interfaces over Node APIs, with auth, data modelling and real-time features.',
    tags: ['React', 'Next.js', 'MongoDB'],
  },
];
