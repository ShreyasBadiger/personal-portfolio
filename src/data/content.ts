const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Shreyas Shankar Badiger',
  shortName: 'Shreyas Badiger',
  role: 'AI / ML Engineer',
  email: 'shreyasbadiger422@gmail.com',
  phone: '+91 93538 58001',
  phoneHref: 'tel:+919353858001',
  location: 'Bengaluru, India',
  linkedin: 'https://www.linkedin.com/in/shreyas-badiger-3676a1287/',
  linkedinLabel: 'in/shreyas-badiger',
  resume: `${base}Shreyas_Badiger_Resume.pdf`,
  resumeDocx: `${base}Shreyas_Badiger_Resume.docx`,
  currentRole: 'Junior Software Engineer — Data Science',
  currentCompany: 'Harman Connected Services (Wipro)',
};

export const navLinks = [
  { id: 'impact', label: 'Impact' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
] as const;

export const marqueeItems = [
  'Python',
  'OpenAI Agents SDK',
  'LangChain',
  'RAG',
  'ChromaDB',
  'Redis',
  'PostgreSQL',
  'Langfuse',
  'LiteLLM',
  'Guardrails',
  'ServiceNow APIs',
  'AWS',
  'Docker',
  'pytest',
];

export const heroStats = [
  { value: 11, suffix: '', label: 'Specialist agents orchestrated', note: 'in production workflows' },
  { value: 32, suffix: '', label: 'Enterprise tools wired in', note: 'across ticketing, knowledge, catalog & incidents' },
  { value: 34, suffix: '', label: 'REST endpoints shipped', note: 'on the multi-agent platform' },
  { value: 8, suffix: '', label: 'Write operations guarded', note: 'before any enterprise change' },
];

export type OrbitNode = {
  id: string;
  label: string;
  shortLabel?: string;
  desc: string;
  log: string;
  icon: 'route' | 'book' | 'package' | 'siren' | 'database' | 'shield';
  position: string;
};

export const orbitNodes: OrbitNode[] = [
  {
    id: 'triage',
    label: 'Triage',
    desc: 'Classifies every incoming request and routes it to the right specialist agent.',
    log: 'coordinator.route(request) → ticketing',
    icon: 'route',
    position: 'top',
  },
  {
    id: 'knowledge',
    label: 'Knowledge',
    desc: 'Runs RAG over enterprise knowledge with ChromaDB semantic search.',
    log: 'knowledge.search(query, top_k=4)',
    icon: 'book',
    position: 'top-right',
  },
  {
    id: 'catalog',
    label: 'Catalog',
    desc: 'Turns a plain-language ask into a validated service-catalog request.',
    log: 'catalog.create(item, guardrail=on)',
    icon: 'package',
    position: 'bottom-right',
  },
  {
    id: 'incident',
    label: 'Incident',
    desc: 'Coordinates major-incident workflows when minutes matter most.',
    log: 'incident.declare(severity="P1")',
    icon: 'siren',
    position: 'bottom',
  },
  {
    id: 'memory',
    label: 'Memory',
    desc: 'Keeps session context in Redis so every turn has the full picture.',
    log: 'session.load(user_id) → redis',
    icon: 'database',
    position: 'bottom-left',
  },
  {
    id: 'guard',
    label: 'Guardrails',
    shortLabel: 'Guards',
    desc: 'Checks prompt injection, validates language and gates 8 write operations.',
    log: 'guardrail.check(write_op) → allow',
    icon: 'shield',
    position: 'top-left',
  },
];

export const pipelineStages = [
  { label: 'Intake', icon: 'inbox' },
  { label: 'Route', icon: 'route' },
  { label: 'Retrieve', icon: 'search' },
  { label: 'Guard', icon: 'shield' },
  { label: 'Act', icon: 'zap' },
  { label: 'Respond', icon: 'send' },
] as const;

export type Scenario = {
  id: string;
  tab: string;
  icon: 'ticket' | 'package' | 'siren' | 'book';
  request: {
    from: string;
    initials: string;
    meta: string;
    subject: string;
    body: string;
  };
  agent: string;
  agentShort: string;
  agentTagline: string;
  tools: string[];
  guardrail: string;
  guardrailKind: 'write' | 'read';
  memory: string;
  stages: string[];
  output: {
    title: string;
    body: string;
    tags: string[];
  };
};

export const scenarios: Scenario[] = [
  {
    id: 'vpn',
    tab: 'VPN keeps dropping',
    icon: 'ticket',
    request: {
      from: 'Finance team',
      initials: 'FT',
      meta: 'Bengaluru · sample request',
      subject: 'VPN keeps dropping',
      body: 'My VPN disconnects every 10 minutes and I can’t reach the finance shared drive. Can you help?',
    },
    agent: 'Ticketing + Knowledge Agents',
    agentShort: 'Ticketing + Knowledge',
    agentTagline: 'Diagnose, retrieve and resolve — with a guarded ticket update.',
    tools: ['ServiceNow REST API', 'ChromaDB', 'Redis', 'Microsoft Decision-1', 'Langfuse'],
    guardrail: 'Write operation #03 — ticket update',
    guardrailKind: 'write',
    memory: 'Redis session + ticket thread',
    stages: [
      'New incident captured. Session context loaded from Redis.',
      'Decision-1 classifies the request → Ticketing Agent. LLM fallback armed for conversation routing.',
      'ChromaDB semantic search returns the top 3 VPN troubleshooting articles.',
      'Prompt-injection scan and language validation pass. Ticket update is gated by its write guardrail.',
      'Ticket update sent through ServiceNow REST with JWT auth and role-based access control.',
      'Resolution drafted with KB citations. Trace and evaluation logged in Langfuse.',
    ],
    output: {
      title: 'Resolution drafted. Ticket updated.',
      body: 'The agent walked the user through a VPN client reconnect, cited two knowledge-base articles and patched the ticket — start to finish.',
      tags: ['Guarded write', 'KB citations', 'Langfuse trace'],
    },
  },
  {
    id: 'catalog',
    tab: 'New laptop request',
    icon: 'package',
    request: {
      from: 'New joiner',
      initials: 'NJ',
      meta: 'Engineering · sample request',
      subject: 'New laptop request',
      body: 'I’m starting Monday and need a standard engineering laptop with design software access. What do I do?',
    },
    agent: 'Service Catalog Agent',
    agentShort: 'Service Catalog',
    agentTagline: 'Maps a plain-language ask to the right catalog item — and files it.',
    tools: ['ServiceNow REST API', 'PostgreSQL', 'Redis', 'Langfuse'],
    guardrail: 'Write operation #07 — catalog request',
    guardrailKind: 'write',
    memory: 'Redis session + catalog context',
    stages: [
      'Request received in plain language. Session attached from Redis.',
      'Coordinator maps intent → Service Catalog Agent.',
      'Catalog items matched against PostgreSQL records and ServiceNow catalog data.',
      'Required fields validated. Catalog submission held behind its execution guardrail.',
      'Request created via ServiceNow API with JWT authentication and RBAC scopes.',
      'Confirmation and next steps returned. Workflow trace sent to Langfuse.',
    ],
    output: {
      title: 'Catalog request created.',
      body: 'The agent translated a plain-language ask into the right catalog item, validated the required fields and submitted the request through a guarded ServiceNow write.',
      tags: ['Guarded write', 'JWT + RBAC', 'PostgreSQL match'],
    },
  },
  {
    id: 'incident',
    tab: 'Major incident',
    icon: 'siren',
    request: {
      from: 'Facilities ops',
      initials: 'FO',
      meta: 'Bengaluru office · sample request',
      subject: 'Email is down for the whole floor',
      body: 'Nobody on the 4th floor can access email. Multiple teams are reporting it and it’s spreading.',
    },
    agent: 'Major Incident Agent',
    agentShort: 'Major Incident',
    agentTagline: 'Spots outage patterns and runs the major-incident declaration workflow.',
    tools: ['ServiceNow REST API', 'PostgreSQL', 'Redis', 'Langfuse'],
    guardrail: 'Write operation #08 — major incident declaration',
    guardrailKind: 'write',
    memory: 'Redis session + related incident context',
    stages: [
      'Incoming report captured. Session loaded and linked to active incidents.',
      'Coordinator detects outage language → Major Incident Agent.',
      'PostgreSQL and ServiceNow data checked for related or duplicate incidents.',
      'Severity and required fields validated. Declaration write gated before submission.',
      'Major incident declared through ServiceNow REST with JWT auth and RBAC.',
      'Incident record and next steps returned to the requester. Trace logged in Langfuse.',
    ],
    output: {
      title: 'Major incident declared.',
      body: 'The agent identified an outage pattern, checked for related incidents and carried the report through the guarded declaration workflow.',
      tags: ['Guarded write', 'Incident correlation', 'Observability'],
    },
  },
  {
    id: 'knowledge',
    tab: 'Policy question',
    icon: 'book',
    request: {
      from: 'Sales ops',
      initials: 'SO',
      meta: 'Sample request',
      subject: 'What’s the remote-access policy?',
      body: 'Can I use personal Wi-Fi for VPN access while travelling? What does our policy actually say?',
    },
    agent: 'Knowledge Agent',
    agentShort: 'Knowledge',
    agentTagline: 'Retrieval-augmented answers grounded in enterprise knowledge — read-only.',
    tools: ['ChromaDB', 'Microsoft Decision-1', 'Langfuse'],
    guardrail: 'Read-only path — no write tool attached',
    guardrailKind: 'read',
    memory: 'Redis session context',
    stages: [
      'Question captured. Session context pulled from Redis.',
      'Coordinator routes the question to the Knowledge Agent.',
      'ChromaDB returns relevant policy chunks through semantic vector search.',
      'Prompt-injection scan and language validation pass. No write tool is attached.',
      'Response composed from retrieved context — no enterprise record is changed.',
      'Answer returned with source citations. Trace logged in Langfuse.',
    ],
    output: {
      title: 'Grounded answer, with citations.',
      body: 'The agent answered from the indexed remote-access policy, pointed to the source passages and left every enterprise system untouched.',
      tags: ['Read-only', 'Source citations', 'RAG over ChromaDB'],
    },
  },
];

export const architectureCards = [
  {
    icon: 'workflow',
    title: 'Orchestration',
    text: 'A coordinator-and-specialist architecture with 11 agents, 32 enterprise tools and 34 REST endpoints.',
  },
  {
    icon: 'database',
    title: 'Retrieval & memory',
    text: 'A RAG pipeline over ChromaDB, Redis session memory, and PostgreSQL + ServiceNow data behind each specialist.',
  },
  {
    icon: 'plug',
    title: 'Enterprise integration',
    text: 'ServiceNow REST APIs secured with JWT authentication and role-based access control.',
  },
  {
    icon: 'shield',
    title: 'Trust & observability',
    text: 'Execution guardrails for 8 write operations, prompt-injection detection, language validation and Langfuse evaluation.',
  },
];

export const experiencePillars = [
  {
    icon: 'workflow',
    title: 'Build & orchestrate',
    text: 'Designed and shipped production agentic AI workflows with Python, OpenAI Agents SDK, LangChain and RAG — 11 specialist agents and 32 enterprise tools.',
  },
  {
    icon: 'pen',
    title: 'Own & design',
    text: 'Owned prompt engineering, agent behavior, memory, orchestration and tool-use patterns across ticketing, knowledge, service catalog and major-incident workflows.',
  },
  {
    icon: 'gauge',
    title: 'Optimize & route',
    text: 'Cut classification cost from ~$0.02 to $0.000003 per call via Microsoft Decision-1 routing with automatic LLM fallback. Achieved ~42% cache hit rate and 33% lower input-token costs on cached requests.',
  },
  {
    icon: 'shield',
    title: 'Harden & observe',
    text: 'Added execution guardrails for 8 write operations, prompt-injection detection and language validation. Integrated ServiceNow with JWT + RBAC, plus CI/CD (Cython, pytest, Ruff) and Langfuse observability.',
  },
];

export const education = [
  {
    degree: 'B.E. Computer Science',
    school: 'Jain College of Engineering',
    period: '2021 — 2025',
    score: 'CGPA 8.8 / 10',
  },
  {
    degree: 'PUC II',
    school: 'KLE PU College',
    period: '',
    score: '90.16%',
  },
];

export const certifications = [
  {
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    icon: 'ai',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    icon: 'cloud',
  },
];

export type SkillGroup = {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  title: string;
  blurb: string;
  skills: string[];
  proof: string;
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'genai',
    name: 'Generative AI & Agents',
    shortName: 'GenAI & Agents',
    icon: 'sparkles',
    title: 'From one prompt to a team of agents.',
    blurb:
      'Designing agent behavior, retrieval and tool use for production systems — with guardrails where it matters.',
    skills: [
      'Large Language Models',
      'Agentic AI',
      'AI agents',
      'RAG',
      'Embeddings',
      'Vector search',
      'Prompt engineering',
      'LLM tool use',
      'ChromaDB',
    ],
    proof: 'ITSM AI Agents Suite in production at Harman Connected Services',
  },
  {
    id: 'frameworks',
    name: 'Frameworks & LLMOps',
    shortName: 'Frameworks & LLMOps',
    icon: 'layers',
    title: 'The orchestration layer around the model.',
    blurb:
      'Wiring agents, tools, model routing, evaluation and observability into one dependable stack.',
    skills: [
      'LangChain',
      'OpenAI Agents SDK',
      'LiteLLM',
      'Langfuse',
      'Guardrails',
      'Microsoft Decision-1',
    ],
    proof: 'Langfuse tracing and evals on the ITSM AI Agents Suite',
  },
  {
    id: 'programming',
    name: 'Programming & APIs',
    shortName: 'Programming & APIs',
    icon: 'code',
    title: 'Python at the core. Clean interfaces at the edges.',
    blurb:
      'Building the backend logic and secure REST integrations that let agents take real action in enterprise systems.',
    skills: ['Python', 'SQL', 'Flask', 'REST APIs', 'ServiceNow APIs', 'JWT'],
    proof: '34 REST endpoints secured with JWT and RBAC',
  },
  {
    id: 'data',
    name: 'Data & Infrastructure',
    shortName: 'Data & Infra',
    icon: 'database',
    title: 'State, vectors and sessions — handled.',
    blurb:
      'Choosing the right store for the job: relational data, vector retrieval, session memory and containerized delivery.',
    skills: ['PostgreSQL', 'SQLite', 'Redis', 'ChromaDB', 'Docker', 'Git', 'GitHub', 'AWS'],
    proof: 'PostgreSQL, Redis and ChromaDB running in production',
  },
  {
    id: 'quality',
    name: 'Quality & Delivery',
    shortName: 'Quality & Delivery',
    icon: 'terminal',
    title: 'Shipping is a habit, not an event.',
    blurb:
      'Keeping agent changes testable and repeatable with automated checks, builds and CI/CD pipelines.',
    skills: ['pytest', 'Unit testing', 'Cython', 'Ruff', 'CI/CD pipelines', 'AI-assisted coding'],
    proof: 'CI/CD covering Cython builds, pytest and Ruff',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    shortName: 'Machine Learning',
    icon: 'brain',
    title: 'Fundamentals that keep the hype in check.',
    blurb:
      'A solid grounding in machine learning and deep learning — how models learn, where they fail, and how to evaluate them in the real world.',
    skills: ['Machine learning', 'Deep learning'],
    proof: 'B.E. Computer Science, CGPA 8.8 / 10',
  },
];
