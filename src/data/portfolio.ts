export type PracticeLensId = "data" | "ai" | "software" | "product";
export type ProjectTrack = "ai" | "software" | "data" | "product";

export interface PracticeLens {
  id: PracticeLensId;
  label: string;
  tagline: string;
  detail: string;
  moodLabel: string;
  flowSteps: [string, string, string];
  sampleArtifacts: string[];
}

export interface FlagshipScreen {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface FlagshipProject {
  id: "rci" | "salesmindai";
  name: string;
  subtitle: string;
  summary: string;
  story: string;
  role: string;
  status: string;
  caseStudyHref: string;
  liveUrl: string;
  liveLabel: string;
  demoRoute?: string;
  githubUrl: string;
  stack: string[];
  highlights: Array<{ value: string; label: string }>;
  screens: FlagshipScreen[];
}

export interface CatalogProject {
  id: string;
  title: string;
  domain: string;
  summary: string;
  approach: string;
  outcome: string;
  tracks: ProjectTrack[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  caseStudyHref?: string;
  githubUrl: string;
  featuredFlagship?: boolean;
}

export interface PillarItem {
  id: PracticeLensId;
  title: string;
  flow: string;
  description: string;
}

export interface NowTrack {
  id: string;
  title: string;
  focus: string;
  description: string;
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Sohham Choudhary",
  monogram: "SC",
  role: "Aspiring AI Engineer",
  institution: "IIM Sambalpur",
  degree: "B.S. in Data Science and Artificial Intelligence",
  period: "2025 to 2029",
  location: "Sambalpur, Odisha, India",
  availability: "Aspiring AI Engineer · Looking for Software, Data & AI/ML internships",
  heroHeadline: "I build with Data, AI & Software.",
  heroBio:
    "I'm Sohham Choudhary, an aspiring AI engineer and Data Science & AI student at IIM Sambalpur, looking for opportunities in software, data, and AI/ML internships. I turn messy questions into clear analytical tools, leak-free ML pipelines, and full-stack interfaces people enjoy using.",
  aboutHeading: "Curious by default. Useful on purpose.",
  aboutIntro:
    "I enjoy the middle layer between an open-ended question and a working system: understanding the structure, testing the trade-offs, and shaping the details that make software feel clear.",
  aboutStory: [
    "I'm currently pursuing a B.S. in Data Science and Artificial Intelligence at IIM Sambalpur. Most of my best learning happens when I take a real problem and push it all the way from messy raw data to a deployed interface.",
    "My work sits across software engineering, applied machine learning, data analysis, and product design. Whether I'm training multilingual transformers with strict leakage controls or wiring a multi-provider AI CRM, I care deeply about systems that hold up under real inspection.",
    "I build software to make complicated information easier to reason about and act on, not to hide complexity behind buzzwords.",
  ],
  socials: {
    github: "https://github.com/Sohham01",
    linkedin: "https://www.linkedin.com/in/sohham-choudhary-6b5015392/",
    email: "sohham63@gmail.com",
    site: "https://sohhamchoudhary.dev",
  },
  experience: {
    role: "Data & Operations Intern",
    organization: "Srijan: Ek Soch",
    period: "Jun 2026",
    location: "Remote",
    summary:
      "Built stakeholder dashboards, analytical reports, and CSR/donor presentations for the Srijan Currymate initiative, while running workshops on Excel, team management, and event coordination for volunteers.",
  },
  currentState: [
    {
      label: "Building",
      value: "Applied NLP & full-stack AI tools",
      note: "Shipping end-to-end systems where evaluation rigor meets clean UX.",
    },
    {
      label: "Learning",
      value: "ML systems, evaluation & DSA",
      note: "Going deeper into transformer calibration, backend reliability, and algorithms.",
    },
    {
      label: "Exploring",
      value: "Human-centered product engineering",
      note: "Making complex models legible, fast, and genuinely helpful to use.",
    },
  ],
};

export const PRACTICE_LENSES: PracticeLens[] = [
  {
    id: "data",
    label: "Data",
    tagline: "Find the structure before reaching for the solution.",
    detail:
      "Clean ingestion, zero-leakage splits, exploratory modeling, and visual analytics that surface what actually matters.",
    moodLabel: "Apricot & twilight slate",
    flowSteps: ["Analyze", "Visualize", "Understand"],
    sampleArtifacts: ["3,557 pseudonymized comments", "Multi-season F1 telemetry", "SVD low-rank study"],
  },
  {
    id: "ai",
    label: "AI / ML",
    tagline: "Turn patterns into decisions people can trust.",
    detail:
      "Domain-adapted transformers, calibrated multi-task classifiers, CNN vision models, and resilient multi-provider LLM routing.",
    moodLabel: "Dusk violet & amber",
    flowSteps: ["Experiment", "Evaluate", "Calibrate"],
    sampleArtifacts: ["MuRIL-DAPT + XLM-R", "4-provider LLM fallback", "FER-2013 DCNN"],
  },
  {
    id: "software",
    label: "Software",
    tagline: "Build the dependable layer that makes the idea real.",
    detail:
      "Typed FastAPI services, relational PostgreSQL schemas, React & Next.js clients, Docker deployments, and automated test suites.",
    moodLabel: "Twilight sage & cobalt",
    flowSteps: ["Design", "Build", "Ship"],
    sampleArtifacts: ["FastAPI + Neon Postgres", "2,238 offline tests", "Zero-ML serverless serving"],
  },
  {
    id: "product",
    label: "Product",
    tagline: "Keep every technical choice pointed at a clearer next move.",
    detail:
      "Interfaces that respect the user's attention: crisp feedback loops, real-world usability, and honest presentation of uncertainty.",
    moodLabel: "Champagne & dusk rose",
    flowSteps: ["Question", "Interface", "Utility"],
    sampleArtifacts: ["RCI Research Studio", "SalesMindAI CRM", "AI Resume Analyzer"],
  },
];

export const FLAGSHIPS: FlagshipProject[] = [
  {
    id: "rci",
    name: "Reddit Community Intelligence",
    subtitle: "Zero-leakage multilingual NLP research studio",
    summary:
      "An end-to-end multilingual NLP platform analyzing pseudonymized Indian MBA and CAT Reddit communities across issue taxonomy, sentiment, response roles, topic discovery, and resolution evidence.",
    story:
      "Public student forums mix English, Hinglish, sarcasm, and buried answers. I engineered a strictly inductive 5-fold pipeline (MuRIL-DAPT-WWM + XLM-RoBERTa) with zero test-thread DAPT leakage, calibrated confidence intervals, and precomputed zero-ML serverless serving so the entire studio runs live with sub-10ms API reads.",
    role: "Creator · ML Pipeline, Backend & Studio UI",
    status: "Live on Vercel & Docker",
    caseStudyHref: "/projects/rci",
    liveUrl: "https://rci-ten.vercel.app/app/",
    liveLabel: "Open live studio",
    githubUrl: "https://github.com/Sohham01/RCI",
    stack: ["Python", "PyTorch", "MuRIL-DAPT", "XLM-RoBERTa", "BERTopic", "FastAPI", "PostgreSQL", "Docker"],
    highlights: [
      { value: "64.62%", label: "5-task Macro F1 (frozen test)" },
      { value: "0 / 44", label: "Test-thread DAPT overlap" },
      { value: "86.57%", label: "E5 issue-solution link F1" },
      { value: "2,238", label: "Automated offline tests" },
    ],
    screens: [
      {
        id: "overview",
        label: "Studio overview",
        src: "/screens/rci-studio.png",
        alt: "Reddit Community Intelligence Studio overview tracing issue categories, canonical response classes, and resolution evidence",
        caption: "Interactive issue-to-evidence flow tracing anonymized discussions from question to explicit resolution signal.",
      },
      {
        id: "models",
        label: "Models & benchmarks",
        src: "/screens/rci-models.png",
        alt: "RCI Studio models and dataset provenance screen showing strict OOF evaluation governance and BERTopic versus NMF comparison",
        caption: "Strict OOF evaluation governance isolating unbiased 3-seed benchmarks and dual topic-model audits.",
      },
      {
        id: "topics",
        label: "Topic map",
        src: "/screens/rci-topics.png",
        alt: "RCI Studio topic constellation comparing deterministic NMF clusters and Hinglish discourse factors",
        caption: "Topic constellation contrasting preserved NMF v1 factors with 35 human-reviewed BERTopic clusters.",
      },
    ],
  },
  {
    id: "salesmindai",
    name: "SalesMindAI",
    subtitle: "Full-stack AI CRM with resilient multi-provider routing",
    summary:
      "A production CRM that brings customer pipelines, tasks, notes, activity logs, configurable analytics, and on-demand AI sales insights into one workspace without single-provider LLM lock-in.",
    story:
      "Small sales teams lose momentum across scattered spreadsheets and brittle single-key AI tools. I architected SalesMindAI with a React 19 + Material UI workspace, a 25+ endpoint FastAPI & Neon PostgreSQL backend, deterministic lead scoring on every record update, and a 4-provider LLM fallback router (Groq → OpenRouter → Cerebras → Gemini).",
    role: "Creator · Full-Stack Architecture & AI Engine",
    status: "Live demo pre-seeded (750 customers)",
    caseStudyHref: "/projects/salesmindai",
    liveUrl: "https://sales-mind-ai-lemon.vercel.app",
    liveLabel: "Launch live app",
    demoRoute: "/projects/salesmindai/demo",
    githubUrl: "https://github.com/Sohham01/SalesMindAI",
    stack: ["React 19", "Material UI", "Recharts", "FastAPI", "SQLAlchemy", "PostgreSQL", "Groq / Gemini"],
    highlights: [
      { value: "40+", label: "Configurable KPI cards" },
      { value: "19", label: "Interactive Recharts views" },
      { value: "25+", label: "FastAPI REST endpoints" },
      { value: "4 LLMs", label: "Automatic fallback chain" },
    ],
    screens: [
      {
        id: "charts",
        label: "Analytics & funnel",
        src: "/screens/salesmind-charts.png",
        alt: "SalesMindAI analytics view displaying task completion donut, lead sources, and stage conversion funnel",
        caption: "Live pipeline telemetry: conversion funnel drop-off, lead sources, and task completion across 750 seeded accounts.",
      },
      {
        id: "insights",
        label: "AI customer drawer",
        src: "/screens/salesmind-ai.png",
        alt: "SalesMindAI customer drawer offering one-click AI lead score, customer health check, next action, and follow-up email drafting",
        caption: "In-context customer drawer exposing lead scoring, account health checks, next-action guidance, and tailored outreach drafting.",
      },
      {
        id: "activity",
        label: "Automated activity",
        src: "/screens/salesmind-features.png",
        alt: "SalesMindAI workspace showing automated AI lead score generation and follow-up task activity timeline",
        caption: "Deterministic lead scoring and automated follow-up task suggestions logged automatically in the activity stream.",
      },
      {
        id: "tasks",
        label: "Task workflows",
        src: "/screens/salesmind-tasks.png",
        alt: "SalesMindAI task management view tracking calls, emails, meetings, priorities, and completion states",
        caption: "Unified sales task workspace with smart priority scoring and customer-linked execution.",
      },
    ],
  },
];

export const CATALOG_PROJECTS: CatalogProject[] = [
  {
    id: "f1-analytics-hub",
    title: "Formula 1 Analytics Hub",
    domain: "Data Analytics & Modeling",
    summary:
      "Multi-season Formula 1 driver, constructor, and race-weekend telemetry dashboard with interactive finish-position regression.",
    approach:
      "Engineered rolling driver-form, career-experience, and prior constructor-standings features over modern-era (2010+) Grand Prix results.",
    outcome:
      "Interactive live Streamlit app with real-time slider simulation, regression feature weights, and R² / MAE / RMSE diagnostics.",
    tracks: ["data", "product"],
    stack: ["Python", "Streamlit", "Pandas", "Plotly", "Scikit-learn"],
    liveUrl: "https://f1-analysis-proj.streamlit.app/",
    liveLabel: "Open live app",
    githubUrl: "https://github.com/Sohham01/F1-analysis-project",
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    domain: "Applied NLP & Career Tooling",
    summary:
      "Structured ATS auditor, job-description keyword matcher, STAR bullet optimizer, and tailored interview-prep studio powered by Gemini 2.5 Flash.",
    approach:
      "Built PDF text extraction via pdfplumber and strict JSON-schema prompts that break resume feedback into completeness, keyword alignment, formatting, and impact phrasing.",
    outcome:
      "End-to-end 4-tab Streamlit workspace generating actionable rewrites and downloadable reports from any uploaded PDF resume.",
    tracks: ["ai", "product", "software"],
    stack: ["Python", "Streamlit", "Gemini 2.5 Flash", "pdfplumber", "Altair"],
    githubUrl: "https://github.com/Sohham01/AI_Resume_Analyzer",
  },
  {
    id: "facial-emotion-recognition",
    title: "Facial Emotion Recognition",
    domain: "Computer Vision & Deep Learning",
    summary:
      "Real-time facial expression classifier trained on 30,219 FER-2013 images using a custom deep CNN with ELU activations and OpenCV webcam inference.",
    approach:
      "Designed a batch-normalized, dropout-regularized DCNN over 5 core facial classes (Anger, Happiness, Sadness, Surprise, Neutral) with Haar Cascade face cropping.",
    outcome:
      "Reached 74.7% held-out validation accuracy (0.74 Macro F1 across 3,022 validation images; 0.88 F1 on Happiness, 0.82 on Surprise) with live webcam frequency charts.",
    tracks: ["ai"],
    stack: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy"],
    githubUrl: "https://github.com/Sohham01/Facial-recognition",
  },
  {
    id: "svd-image-compression",
    title: "SVD Image Compression",
    domain: "Linear Algebra & Scientific Computing",
    summary:
      "Mathematical computing study applying Singular Value Decomposition to benchmark low-rank image reconstruction quality.",
    approach:
      "Decomposed grayscale and RGB channel matrices across varying rank k thresholds, tracking singular-value energy retention alongside pixel-level error.",
    outcome:
      "Quantified the exact storage-versus-fidelity curve through PSNR metrics, energy spectra, and visual side-by-side reconstructions.",
    tracks: ["data"],
    stack: ["Python", "NumPy", "SciPy", "Matplotlib"],
    githubUrl: "https://github.com/Sohham01/SVD-Image-Compression",
  },
  {
    id: "rci-ref",
    title: "Reddit Community Intelligence",
    domain: "Flagship · Multilingual NLP",
    summary:
      "Zero-leakage multilingual NLP research studio analyzing Indian MBA and CAT Reddit communities (64.62% 5-task Macro F1, 2,238 tests).",
    approach: "5-fold MuRIL-DAPT-WWM + XLM-RoBERTa ensembles, dual NMF/BERTopic discovery, and E5 issue-solution linking.",
    outcome: "Zero-ML serverless production studio on Vercel & Docker with 0/44 test-thread DAPT leakage.",
    tracks: ["ai", "data", "software", "product"],
    stack: ["PyTorch", "Transformers", "FastAPI", "PostgreSQL", "Docker"],
    liveUrl: "https://rci-ten.vercel.app/app/",
    liveLabel: "Live studio",
    caseStudyHref: "/projects/rci",
    githubUrl: "https://github.com/Sohham01/RCI",
    featuredFlagship: true,
  },
  {
    id: "salesmindai-ref",
    title: "SalesMindAI",
    domain: "Flagship · Full-Stack AI CRM",
    summary:
      "Production CRM centralizing customer pipelines, 40+ KPI cards, 19 charts, and a 4-provider LLM fallback engine.",
    approach: "React 19 + Material UI client backed by 25+ FastAPI routes, SQLAlchemy/Alembic migrations, and Neon PostgreSQL.",
    outcome: "Pre-seeded 750-customer live demo with automated lead scoring and instant provider failover.",
    tracks: ["ai", "software", "data", "product"],
    stack: ["React 19", "Material UI", "FastAPI", "PostgreSQL", "LLM Router"],
    liveUrl: "https://sales-mind-ai-lemon.vercel.app",
    liveLabel: "Live app",
    caseStudyHref: "/projects/salesmindai",
    githubUrl: "https://github.com/Sohham01/SalesMindAI",
    featuredFlagship: true,
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: "data",
    title: "Data",
    flow: "Analyze → Visualize → Understand",
    description:
      "Turning noisy, unorganized datasets into leak-free splits, interpretable models, and decision-ready visual narratives.",
  },
  {
    id: "ai",
    title: "AI & ML",
    flow: "Experiment → Evaluate → Calibrate",
    description:
      "Training domain-adapted transformers, vision CNNs, and resilient LLM workflows backed by real held-out evaluation.",
  },
  {
    id: "software",
    title: "Software",
    flow: "Design → Build → Ship",
    description:
      "Engineering typed APIs, relational data layers, responsive frontends, and automated test suites that stay maintainable.",
  },
  {
    id: "product",
    title: "Product",
    flow: "Question → Interface → Utility",
    description:
      "Translating raw model outputs into crisp, intuitive tools where users immediately see what changed and what to do next.",
  },
];

export const NOW_TRACKS: NowTrack[] = [
  {
    id: "dsa",
    title: "Algorithms & DSA",
    focus: "Core craft",
    description:
      "Sharpening problem-solving speed and structural thinking through consistent Python algorithmic practice.",
  },
  {
    id: "ml",
    title: "Applied ML Systems",
    focus: "Research depth",
    description:
      "Moving past isolated notebooks into leakage-audited training pipelines, calibration, and low-latency serving.",
  },
  {
    id: "systems",
    title: "Full-Stack Engineering",
    focus: "Production habits",
    description:
      "Designing cohesive APIs, CI pipelines, migrations, and accessible interfaces that feel cohesive from end to end.",
  },
  {
    id: "product",
    title: "Product Intuition",
    focus: "User clarity",
    description:
      "Studying how interaction design and clear visual hierarchy turn technical capability into something people trust.",
  },
];

export const TOOLBOX: ToolGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "ML & NLP",
    items: ["PyTorch", "Transformers", "MuRIL & XLM-R", "BERTopic", "TensorFlow", "Scikit-learn", "OpenCV"],
  },
  {
    category: "Backend & Web",
    items: ["FastAPI", "React", "Next.js", "PostgreSQL", "SQLAlchemy", "Alembic", "Material UI", "Streamlit"],
  },
  {
    category: "Data & Infra",
    items: ["Pandas", "NumPy", "Plotly", "Power BI", "Docker", "Pytest", "GitHub Actions", "Vercel & Neon"],
  },
];

export const RCI_BENCHMARKS = [
  {
    architecture: "Logistic Regression (Word+Char TF-IDF)",
    testF1: "49.91%",
    probeF1: "33.38%",
    ece: "0.098",
    latency: "0.69 ms",
    params: "113.5K",
  },
  {
    architecture: "ANN (2-Layer GELU + LayerNorm MLP)",
    testF1: "43.62%",
    probeF1: "40.87%",
    ece: "0.093",
    latency: "0.72 ms",
    params: "821.4K",
  },
  {
    architecture: "1D TextCNN (Multi-Kernel k=2..5)",
    testF1: "42.09%",
    probeF1: "26.05%",
    ece: "0.094",
    latency: "0.13 ms",
    params: "339.7K",
  },
  {
    architecture: "MuRIL-DAPT-WWM (Strict Inductive)",
    testF1: "62.99%",
    probeF1: "53.76%",
    ece: "0.053",
    latency: "5.42 ms",
    params: "237.6M",
  },
  {
    architecture: "Deployed V6.1 (MuRIL-WWM + XLM-R)",
    testF1: "64.62% strict OOF",
    probeF1: "54.07%",
    ece: "0.059",
    latency: "5.47 ms",
    params: "237.6M / 278M",
    highlight: true,
  },
];

export const RCI_TASKS = [
  {
    task: "Issue Taxonomy",
    setup: "8-label · parent_pair · ASL",
    winner: "MuRIL-DAPT-WWM",
    f1: "60.83%",
    calibration: "OOF Platt (0.012 ECE)",
  },
  {
    task: "Solution Detection",
    setup: "Binary · CE-weighted",
    winner: "XLM-RoBERTa-base",
    f1: "84.57%",
    calibration: "5-Fold T=1.0 (0.104 ECE)",
  },
  {
    task: "Sentiment",
    setup: "3-class · CE-weighted",
    winner: "MuRIL-DAPT-WWM",
    f1: "65.11%",
    calibration: "5-Fold T=1.0 (0.104 ECE)",
  },
  {
    task: "Response Role",
    setup: "6 canonical classes · CE-weighted",
    winner: "XLM-RoBERTa-base",
    f1: "56.42%",
    calibration: "5-Fold T=1.0 (0.066 ECE)",
  },
  {
    task: "Emotion",
    setup: "6-label · ASL",
    winner: "MuRIL-DAPT-WWM",
    f1: "61.04%",
    calibration: "OOF Platt (0.007 ECE)",
  },
];

export const SALESMIND_METRICS = [
  { value: "10,400+", label: "Lines of application code" },
  { value: "40+", label: "Configurable KPI cards" },
  { value: "19", label: "Interactive Recharts views" },
  { value: "25+", label: "FastAPI REST endpoints" },
];

export const SALESMIND_LAYERS = [
  {
    title: "React 19 & Material UI",
    detail:
      "35 modular React components, 19 Recharts visualizations, 40+ configurable KPIs, and Axios JWT refresh interceptors.",
    deployment: "Vercel frontend",
  },
  {
    title: "FastAPI & Pydantic",
    detail:
      "25+ typed REST endpoints spanning auth, customers, tasks, notes, analytics, CSV/XLSX import-export, and IP rate limiting.",
    deployment: "Render REST API",
  },
  {
    title: "PostgreSQL & Alembic",
    detail:
      "Six SQLAlchemy relational models with automated startup Alembic migrations and strict user-scoped data isolation.",
    deployment: "Neon database",
  },
  {
    title: "4-Provider LLM Router",
    detail:
      "Automatic sequential failover across Groq, OpenRouter, Cerebras, and Gemini for lead scoring, health checks, and email drafting.",
    deployment: "Zero single-vendor lock-in",
  },
];
