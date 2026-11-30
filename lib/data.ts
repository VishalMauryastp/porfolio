/** Public site URL, no trailing slash. Change this one value if the domain changes. */
export const SITE_URL = "https://porfolio-sand-gamma.vercel.app";
export const EMAIL = "vishalmauryaab@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/in-vishalmaurya/";
export const GITHUB = "https://github.com/VishalMauryastp";

export const NAV = [
  { id: "stack", label: "Tech stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const FACTS = [
  { label: "Currently", value: "Aiqwip Technologies" },
  { label: "Working since", value: "January 2023" },
  { label: "Focus", value: "Full-stack SaaS" },
];

/** Tools per layer. `core` tools are the ones used most and render bold. */
export const STACK = [
  {
    layer: "Front end",
    core: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    rest: ["shadcn/ui", "Redux", "TanStack Start", "JavaScript"],
  },
  {
    layer: "Back end",
    core: ["FastAPI", "Node.js", "Django"],
    rest: ["Express", "REST", "WebSockets", "Celery", "SQLAlchemy / Alembic", "JWT / OAuth / Better Auth"],
  },
  {
    layer: "Data",
    core: ["PostgreSQL", "Redis", "MongoDB"],
    rest: ["MySQL", "Firebase / Firestore"],
  },
  {
    layer: "Infrastructure",
    core: ["Docker", "GitHub Actions"],
    rest: ["nginx", "GCP Cloud Run", "AWS EC2", "Azure", "DigitalOcean"],
  },
  {
    layer: "AI and integrations",
    core: ["OpenAI / Azure OpenAI", "Claude", "WhatsApp Cloud API"],
    rest: ["LangGraph", "LangChain", "Gemini", "LiveKit", "ElevenLabs", "Twilio / SIP", "pgvector", "Pinecone"],
  },
];

export const JOBS = [
  {
    when: "May 2025 – now",
    current: true,
    title: "Software Engineer",
    org: "Aiqwip Technologies",
    points: [
      "Building AI-driven applications with React / Next.js on the front end and Django / FastAPI / Node.js behind it.",
      "Shipped CAworks.ai, Aime, PeopleMint, Edzlms.ai and LiveLearn, owning the backend systems that run their AI workflows.",
    ],
  },
  {
    when: "May 2024 – May 2025",
    title: "Web Developer (MERN)",
    org: "SIB Infotech",
    points: [
      "Built full-stack MERN applications and improved system performance by 40%.",
      "Reviewed code and mentored junior developers.",
      "Integrated third-party APIs and set up state management with Redux and Context.",
    ],
  },
  {
    when: "Nov 2023 – May 2024",
    title: "Full Stack Developer",
    org: "Gronity Web Solution",
    points: [
      "Built Next.js / React front ends and Node.js / Express services.",
      "Cut load times by 30%, which lifted engagement by 45%.",
    ],
  },
  {
    when: "Jan 2023 – Nov 2023",
    title: "Full Stack Developer",
    org: "HomzNOffiz India, remote",
    points: ["Maintained MERN applications and worked with design on UI changes that raised engagement by 30%."],
  },
];

export type Project = {
  id: string;
  name: string;
  meta: string;
  /** One-line description for the project list row. */
  desc?: string;
  summary: string;
  pointsLabel: string;
  points: string[];
  stack?: string[];
  url?: string;
  urlLabel?: string;
};

/** First entry is the featured project; the rest render as the project list. */
export const PROJECTS: Project[] = [
  {
    id: "caworks",
    name: "CAworks.ai",
    meta: "Main product · Accounting SaaS",
    summary:
      "A multi-tenant SaaS for Indian chartered-accountant firms that automates the monthly compliance cycle. It collects client documents over WhatsApp, reads and reconciles them with AI, and chases clients for anything missing. Firms get bank, GST and ledger reconciliation views, a compliance calendar and in-app notifications.",
    pointsLabel: "What I built",
    points: [
      "Integrated the Meta WhatsApp Cloud API: a real-time shared inbox over WebSockets and Redis pub/sub, webhook handling, and template messages that follow Meta's 24-hour messaging window.",
      "Built the AI document pipeline as Celery background jobs. Claude digitises invoices and bank statements and matches invoices to bank transactions automatically.",
      "Login-free upload links that clients open from WhatsApp, plus scheduled reminders that track requested and received documents for each monthly, quarterly and yearly cycle.",
      "Tenant-isolated data access with admin, member and super-admin roles and plan gating, using Better Auth sessions checked by the backend.",
      "Containerised the services with Docker Compose behind nginx, with GitHub Actions CI (pytest, Vitest, lint, build) and automated production deploys.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "Better Auth", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Celery", "Redis", "Claude API", "WhatsApp Cloud API", "Docker", "nginx", "GitHub Actions"],
    url: "https://www.caworks.ai/",
    urlLabel: "Visit caworks.ai",
  },
  {
    id: "altek-receptionist",
    name: "Altek AI receptionist",
    meta: "Hotel voice agent",
    desc: "A multilingual phone agent that answers hotel calls, books rooms through Mews and takes payment by SMS link.",
    summary:
      "An AI phone receptionist for hotels. Guests call the hotel's number and the agent answers questions, checks free rooms and prices, books rooms, takes payment by SMS link and transfers the call to staff when needed. It speaks the caller's language and serves many hotels from one deployment.",
    pointsLabel: "What I built",
    points: [
      "Designed the call path end to end: Twilio and SIP lines go to ElevenLabs for speech, which calls a FastAPI service that runs its own tool loop on Azure OpenAI.",
      "Connected the Mews booking system through 12+ voice tools: availability, booking, changes, cancellations, extras, guest profiles and payment status. Callers confirm booking number, last name and arrival date before an existing booking is touched.",
      "Payment over the phone: the agent texts a payment link, holds the room for a set time and releases it if nobody pays. A Mews webhook confirms paid bookings within seconds.",
      "Multi-hotel setup: the dialled number selects the hotel's greeting, voice, language, transfer list and enabled tools. A Redis-backed switch can stop the agent from the very next call.",
      "Faster, more natural calls: the language locks after two turns, lookups start early with short filler lines, and every turn's timing is logged.",
      "Call logging with LLM-written call summaries and a React dashboard for hotel staff. Shipped with 383 automated tests and Cloud Run deployments.",
    ],
    stack: ["FastAPI", "async SQLAlchemy", "PostgreSQL", "Alembic", "Redis", "Azure OpenAI", "ElevenLabs", "Twilio / SIP", "Mews API", "React", "TypeScript", "Docker", "Cloud Run"],
    url: "https://altek.ai",
    urlLabel: "Visit altek.ai",
  },
  {
    id: "altek-dashboard",
    name: "Altek Dashboard",
    meta: "Backend rebuild and UI revamp",
    desc: "Many small Firebase backends merged into one scalable PostgreSQL backend, with a revamped dashboard.",
    summary:
      "Altek's product ran on Firebase, spread across many small, separate backend services that were hard to extend. We merged them into one scalable backend on PostgreSQL and revamped the dashboard the team uses every day.",
    pointsLabel: "What I did",
    points: [
      "Designed the PostgreSQL schema for the whole product.",
      "Migrated the data from Firestore to PostgreSQL.",
      "Worked on merging the separate Firebase backends into one backend.",
      "Revamped the dashboard UI.",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Firebase / Firestore"],
    url: "https://altek.ai",
    urlLabel: "Visit altek.ai",
  },
  {
    id: "aime",
    name: "Aime",
    meta: "No-code AI agent platform",
    desc: "Businesses build AI assistants, train them on their own documents and chat with them in real time.",
    summary:
      "A platform where businesses create AI assistants, train them on their own documents and chat with them, without writing code. I was the primary developer.",
    pointsLabel: "What I built",
    points: [
      "Agent builder with custom instructions, personality, tone, model, temperature and welcome message.",
      "Knowledge base for PDF, Word, CSV, text files and web pages, processed in the background, with a chunk viewer that shows how each document was split and indexed.",
      "Answers from the user's own documents: chunks stored as OpenAI embeddings in pgvector, with images and tables described by GPT vision so they can be searched too.",
      "A LangGraph ReAct agent that decides on its own when to search the knowledge base or the web.",
      "Real-time chat that streams answers and reasoning steps over WebSockets, with saved history and voice input.",
      "Long-term memory of user facts and preferences, agent sharing by viewer or editor role, prompt versioning and usage analytics.",
      "JWT auth with refresh tokens, admin and user roles and per-user token limits. API, worker and Redis shipped with Docker Compose behind nginx.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "pgvector", "LangGraph", "LangChain", "Celery", "Redis", "Docker"],
    url: "https://aime.aiqwip.in/",
    urlLabel: "Visit Aime",
  },
  {
    id: "peoplemint",
    name: "PeopleMint",
    meta: "AI hiring platform",
    desc: "Screens resumes, ranks candidates and runs simulated AI interviews with feedback for the hiring team.",
    summary: "An AI-powered recruitment platform that helps a hiring team get from a pile of applications to a shortlist faster.",
    pointsLabel: "What it does",
    points: [
      "Screens resumes and ranks candidates against the role.",
      "Runs simulated AI interviews with candidates in real time.",
      "Generates interview feedback and automates the hiring workflow.",
    ],
    stack: ["Next.js", "React", "FastAPI", "PostgreSQL", "Redis", "LiveKit", "ElevenLabs", "AWS S3 / MinIO", "Docker"],
    url: "https://peoplemint.aiqwip.in/",
    urlLabel: "Visit PeopleMint",
  },
  {
    id: "edzlms",
    name: "Edzlms.ai",
    meta: "Interview practice",
    desc: "Real-time interview roleplay with an AI partner, with recorded sessions and structured feedback.",
    summary:
      "An AI roleplay platform for interview practice and training. Candidates talk with an AI partner in real time and review the session afterwards.",
    pointsLabel: "What it does",
    points: [
      "Real-time spoken roleplay conversations with an AI partner.",
      "Session recording, with feedback workflows after each session.",
      "Role-based access so it scales across many learners.",
    ],
    stack: ["Next.js", "React", "FastAPI", "PostgreSQL", "Redis", "LiveKit", "ElevenLabs", "AWS S3 / MinIO", "Docker"],
    url: "https://devroleplay.edzlms.com/",
    urlLabel: "Visit Edzlms.ai",
  },
  {
    id: "livelearn",
    name: "LiveLearn",
    meta: "Live classes and webinars",
    desc: "Live video classes with chat, recording, screen sharing, breakout rooms, polls and attendance.",
    summary: "A live classroom platform for teachers and training teams, built to handle real-time video at scale.",
    pointsLabel: "What it does",
    points: [
      "Real-time video with chat, recording and screen sharing.",
      "Waiting rooms, breakout rooms, hand raise and polls.",
      "Attendance tracking, resource sharing, persistent chat and notifications.",
      "Recurring class scheduling and role-based access.",
    ],
    stack: ["Next.js", "React", "FastAPI", "PostgreSQL", "Redis", "LiveKit", "WebSockets", "AWS S3 / MinIO", "Docker"],
  },
  {
    id: "ghost",
    name: "Ghost Agent",
    meta: "Contact-center copilot",
    desc: "Pulls up customer information and handles order status, cancellations and inquiries during a call.",
    summary:
      "An AI copilot for contact-center staff. While an agent is on a call, Ghost Agent pulls up the customer's information and handles common requests, so staff don't have to switch between systems.",
    pointsLabel: "What it does",
    points: [
      "Brings up the customer's details as soon as the conversation starts.",
      "Checks order status and cancels orders on request.",
      "Answers common customer inquiries.",
    ],
  },
];

export const FEATURED_LEAD =
  "A multi-tenant SaaS for Indian chartered-accountant firms that automates the monthly compliance cycle. It collects client documents over WhatsApp, reads and reconciles them with AI, and chases clients for anything missing.";
export const FEATURED_STACK =
  "Next.js · React · TypeScript · Better Auth · FastAPI · PostgreSQL · SQLAlchemy · Celery · Redis · Claude API · WhatsApp Cloud API · Docker";

export const FLOW = [
  { title: "Firm requests documents", desc: "Scheduled WhatsApp reminder with an upload link" },
  { title: "Client uploads", desc: "Secure link opened from WhatsApp, no login needed" },
  { title: "Read and matched", desc: "Celery job: Claude digitises the document and matches it to bank transactions" },
  { title: "Firm reconciles", desc: "Bank, GST and ledger reconciliation views" },
];
export const FLOW_OUTCOMES = ["Gaps flagged to the client", "Shared WhatsApp inbox", "Compliance calendar"];
