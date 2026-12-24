export const ROLES = [
  'LLM agents',
  'RAG systems',
  'DeployCue',
];

export const PROFILE = {
  name: 'Keerthi N',
  eyebrow: 'AI/ML ENGINEER · BENGALURU · CLASS OF 2027',
  headlinePrefix: 'I build AI that',
  headlineEmphasis: 'actually',
  headlineContinuation: 'works,',
  headlineSuffix: 'and prove it.',
  subtitle:
    'Final-year CSE student and AI/ML intern at ProEmbSys. I build LLM agents, RAG systems and ML pipelines from scratch, and test every one on real data before I call it done.',
  availability: 'Open to AI/ML internships',
  currentRoleShort: 'AI/ML Intern @ ProEmbSys',
  collegeShort: 'Maharaja Institute of Technology, Mysore',
  location: 'Bengaluru, Karnataka, India',
  email: 'keerthi.narayan1980@gmail.com',
  phone: '+91-9606595604',
  resumeUrl: '/Keerthi_N_Resume_.pdf',
  image: '/real_profile.jpg',
  github: 'https://github.com/keerthi-180205',
  linkedin: 'https://linkedin.com/in/keerthi-n-tech',
  youtube: 'https://youtube.com/@codingkannadiga-18',
  leetcode: 'https://leetcode.com/u/_keerthi-spec/',
  x: 'https://x.com/Keerthi180205',
};

export const PROJECTS = [
  {
    id: 'triagebot',
    num: '01',
    tag: 'FEATURED · LLM AGENT',
    shortTag: 'LLM AGENT',
    metric: '0.95 accuracy',
    metricBig: '0.95',
    metricLabel: 'accuracy on 114 labelled issues',
    name: 'TriageBot: LLM Agent with Evaluation',
    summary:
      'Multi-step LangGraph agent that classifies a GitHub issue, retrieves related code with a pgvector search tool, decides the action and acts through the GitHub API, using structured LLM outputs.',
    evidence:
      'Evaluated on 114 hand-labelled real issues with dev and test splits (0.95 accuracy, 0.92 macro F1 on dev); traced low spam recall to 3 missed posts and fixed the prompt; logged tokens, cost and latency.',
    stack: 'Python · LangGraph · Gemini · pgvector · FastAPI',
    github: 'https://github.com/keerthi-180205/triagebot',
    liveDemo: null,
    problem:
      'Triaging GitHub issues by hand is slow, and an LLM agent can only be trusted if its decisions are measured against real, labelled data.',
    built:
      'Built a LangGraph agent that classifies each issue, searches related code through a pgvector tool, decides the action and acts via the GitHub API with structured outputs. It runs as a service: signed FastAPI webhook, Redis job queue with retries, and PostgreSQL storage.',
    result:
      '0.95 accuracy and 0.92 macro F1 on the dev split of 114 hand-labelled issues; the low spam recall was traced to 3 missed posts and fixed, with tokens, cost and latency logged.',
  },
  {
    id: 'lecturelens',
    num: '02',
    tag: 'GENAI · RAG',
    shortTag: 'GENAI',
    metric: '20/20 retrieval',
    metricBig: '20/20',
    metricLabel: 'top-1 lesson retrieval',
    name: 'LectureLens: RAG System on Open-Weight Models',
    summary:
      'RAG tutor over 488 lecture chunks that answers with timestamps, running a 4B LLM and embeddings on a 4 GB GPU (about 390 MB per query), served through 8 FastAPI endpoints.',
    evidence:
      'Hybrid BM25 + vector search (RRF) found the right lesson on 20/20 questions vs 17/20 vector-only and 12/20 keyword-only; answers reviewed for hallucinations; 65 tests.',
    stack: 'Python · Ollama · ChromaDB · FastAPI',
    github: 'https://github.com/keerthi-180205/lecturelens',
    liveDemo: null,
    problem: 'Long YouTube courses are hard to search, verify, and revise.',
    built:
      'Indexed 488 lecture chunks in ChromaDB and fused vector + BM25 search with reciprocal rank fusion. Added a 4B open-weight LLM via Ollama for timestamp-linked answers, reviewed answers for hallucinations, and served it through 8 FastAPI endpoints with 65 automated tests.',
    result:
      'Ranked the correct lesson first on 20/20 questions on a fixed test set, compared to 17/20 for vector-only and 12/20 for keyword-only.',
  },
  {
    id: 'mlops',
    num: '03',
    tag: 'MLOPS',
    shortTag: 'MLOPS',
    metric: '0.85 ROC-AUC',
    metricBig: '0.85',
    metricLabel: 'ROC-AUC on 381K records',
    name: 'Drift-Aware MLOps Pipeline',
    summary:
      'End-to-end ML pipeline on 381,000 records with Evidently drift checks on 10 features and retraining gated on F1.',
    evidence:
      'Reached 0.85 ROC-AUC and 80% recall, and caught an evaluation flaw that had inflated F1 from 0.42 to 0.93.',
    stack: 'Python · scikit-learn · Evidently · Docker · AWS ECR · GitHub Actions',
    github: 'https://github.com/keerthi-180205/vehicle-insurance-data-pipeline',
    liveDemo: null,
    problem:
      'Production models silently degrade under data drift, and leaked or resampled validation splits hide true classifier performance.',
    built:
      'Added Evidently drift checks on 10 features with retraining gated on F1, and packaged the model with Docker, pushing it to AWS ECR through GitHub Actions CI/CD.',
    result:
      '0.85 ROC-AUC and 80% recall after fixing the evaluation flaw that inflated F1 (0.93 inflated vs 0.42 actual).',
  },
  {
    id: 'gurgaon',
    num: '04',
    tag: 'ML · LIVE',
    shortTag: 'ML · LIVE',
    metric: '0.92 R²',
    metricBig: '0.92 R²',
    metricLabel: 'across 3,554 listings',
    name: 'Gurgaon Real Estate Hub',
    summary:
      'XGBoost price model on 3,554 Gurgaon listings, deployed live with an apartment recommender.',
    evidence:
      'Raised prediction interval coverage from 61% to 82% on unseen data.',
    stack: 'Python · XGBoost · FastAPI · Vercel',
    github: 'https://github.com/keerthi-180205/real-estate-integellence-system',
    liveDemo: 'https://gurgaon-estate-hub.vercel.app/',
    problem:
      'Buyers struggle to judge whether a Gurgaon listing is fairly priced and how wide the uncertainty band really is.',
    built:
      'Trained an XGBoost price model on 3,554 listings, replaced fixed price ranges with calibrated prediction intervals, and deployed it live with an apartment recommender.',
    result:
      'R² 0.92 on 3,554 listings, with prediction interval coverage on unseen data raised from 61% to 82%.',
  },
];

export const STACK = [
  'Python',
  'LangGraph',
  'Gemini',
  'FastAPI',
  'PyTorch',
  'XGBoost',
  'scikit-learn',
  'pgvector',
  'ChromaDB',
  'Ollama',
  'BM25 + RRF',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Evidently',
  'AWS (ECR)',
  'OpenCV',
];

export const APPROACH = [
  {
    numeral: 'i.',
    title: 'Build end to end',
    body: 'From data pipelines and embeddings to agents, FastAPI backends, Docker, tests, and CI/CD.',
  },
  {
    numeral: 'ii.',
    title: 'Prove it with evals',
    body: 'I write the evaluation before trusting a change: 114 hand-labelled issues for TriageBot, and 20/20 vs 17/20 for hybrid vs vector-only search in LectureLens.',
  },
  {
    numeral: 'iii.',
    title: 'Fix failures with evidence',
    body: 'When a model reported 0.93 F1, I traced it to resampled test leakage, corrected the split (0.42), and tuned to 0.45.',
  },
];

export const JOURNEY = [
  {
    period: 'AUG 2026 – PRESENT · BENGALURU',
    title: 'AI/ML Intern · ProEmbSys Technologies Pvt Ltd',
    points: [
      'PCB classifier: prepared a dataset of 800 real board images with OpenCV preprocessing and trained a CNN that identifies four board variants with over 90% accuracy.',
      'Venue 3D design platform: built a browser-based 3D tool where event managers lay out a hall from its measurements, place 29 decor types, walk through it in first person and get a GST price quote.',
      'Built a pipeline that turns a phone video narrated in Kannada, Hindi or English into a design: on-device speech-to-text and a local LLM fill in the event requirements, and a rule-based planner builds the layout.',
      'Tested the speech step on 28 test sentences (19 fully correct) and the planner on 1,120 generated layouts with no seat outside the hall or overlapping; converted room videos into 3D Gaussian-splat scenes.',
    ],
    active: true,
  },
  {
    period: '2025 – PRESENT · YOUTUBE',
    title: 'Coding Kannadiga · Content Creator & Technical Educator',
    points: [
      'Teach programming, data science, and machine learning in Kannada and English through project walkthroughs.',
      'Runner-Up, 3D Drone Simulation (Autonomous Navigation); completed a Data Science course (CodeWithHarry).',
    ],
    active: false,
  },
  {
    period: '2023 – 2027 · MYSORE',
    title: 'B.E. Computer Science & Engineering, MIT Mysore',
    description: 'Maharaja Institute of Technology, Mysore · CGPA 8.77.',
    active: false,
  },
];

export const TOOLKIT = [
  {
    title: 'LANGUAGES',
    items: ['Python', 'SQL', 'Java'],
  },
  {
    title: 'LLMS & AGENTS',
    items: [
      'LangGraph',
      'Multi-step Agents',
      'Tool Calling',
      'RAG',
      'Hybrid Search (BM25 + Vectors)',
      'Prompt Engineering',
      'Structured Outputs',
      'Embeddings',
      'Gemini API',
      'Open-weight Models via Ollama',
    ],
  },
  {
    title: 'MACHINE LEARNING',
    items: [
      'scikit-learn',
      'XGBoost',
      'PyTorch',
      'CNNs',
      'pandas',
      'NumPy',
      'Feature Engineering',
      'Cross-validation',
      'Model Evaluation (Precision/Recall/F1, ROC-AUC, R²)',
      'Statistics',
    ],
  },
  {
    title: 'DEPLOYMENT & TOOLS',
    items: [
      'FastAPI',
      'Docker',
      'AWS (ECR)',
      'GitHub Actions (CI/CD)',
      'Git',
      'pytest',
      'PostgreSQL',
      'Redis',
      'ChromaDB',
      'pgvector',
      'Linux',
    ],
  },
];

export const TERMINAL_COMMANDS = {
  help: 'Commands: about · projects · triagebot · lecturelens · mlops · gurgaon · stack · experience · achievements · contact · clear',
  about:
    'Keerthi N — CSE undergraduate (2027) & AI/ML Intern at ProEmbSys, Bengaluru. Building LLM agents, RAG systems and ML pipelines, tested on real data with evals.',
  projects:
    '01 TriageBot: LangGraph agent, 0.95 accuracy on 114 labelled issues (GitHub)\n02 LectureLens: RAG on open-weight models, 20/20 retrieval (GitHub)\n03 Drift-Aware MLOps Pipeline: 0.85 ROC-AUC on 381K records (GitHub)\n04 Gurgaon Real Estate Hub: 0.92 R² (Live Demo + GitHub)',
  triagebot:
    'LangGraph agent: classifies a GitHub issue, retrieves related code via pgvector, decides and acts through the GitHub API · 114 hand-labelled issues, 0.95 accuracy / 0.92 macro F1 on dev · FastAPI webhook + Redis queue + PostgreSQL.',
  lecturelens:
    'RAG tutor over 488 lecture chunks · 4B LLM + embeddings on a 4 GB GPU (~390 MB/query) · hybrid BM25 + vector RRF found the right lesson on 20/20 vs 17/20 vector-only · 8 FastAPI endpoints · 65 tests.',
  mlops:
    '381,000 records · Evidently drift checks on 10 features · retraining gated on F1 · Docker -> AWS ECR via GitHub Actions · 0.85 ROC-AUC, 80% recall · caught an F1 flaw (0.93 inflated vs 0.42 real).',
  gurgaon:
    'XGBoost price model on 3,554 Gurgaon listings · R² 0.92 · interval coverage 61% -> 82% on unseen data · live on Vercel with an apartment recommender.',
  stack:
    'Python · SQL · Java · LangGraph · Gemini · RAG · Ollama · scikit-learn · XGBoost · PyTorch · FastAPI · Docker · AWS (ECR) · GitHub Actions · PostgreSQL · Redis · ChromaDB · pgvector · Linux',
  experience:
    'AI/ML Intern @ ProEmbSys Technologies Pvt Ltd, Bengaluru (Aug 2026–Present): PCB variant CNN (800 images, 90%+ accuracy) · Venue 3D design platform with 29 decor types, first-person walkthrough and GST quote · Kannada/Hindi/English phone-video-to-design pipeline.',
  achievements:
    'Runner-Up, 3D Drone Simulation (Autonomous Navigation) · Data Science course (CodeWithHarry).',
  education:
    'B.E. Computer Science & Engineering · Maharaja Institute of Technology, Mysore (2023–2027) · CGPA 8.77.',
  contact:
    'keerthi.narayan1980@gmail.com · +91-9606595604 · github.com/keerthi-180205 · linkedin.com/in/keerthi-n-tech',
};

const QA_CHUNKS = [
  {
    keywords: ['intern', 'internship', 'proembsys', 'work', 'experience', 'pcb', 'vision', 'cnn'],
    answer:
      'AI/ML Intern at ProEmbSys Technologies Pvt Ltd (Bengaluru, Aug 2026–Present): built a PCB variant classifier (OpenCV + CNN, 800 images, 4 variants, 90%+ accuracy), a Venue 3D design platform, and a multilingual phone-video-to-design pipeline.',
  },
  {
    keywords: ['venue', '3d', 'event', 'hall', 'decor', 'gst', 'kannada', 'hindi', 'speech', 'gaussian', 'splat', 'planner', 'walkthrough'],
    answer:
      'Venue 3D design platform: a browser-based tool where event managers lay out a hall from its measurements, place 29 decor types, walk through it in first person and get a GST price quote. A pipeline turns a phone video narrated in Kannada, Hindi or English into a design (on-device speech-to-text + local LLM + rule-based planner). Speech step: 19/28 sentences fully correct; planner: 1,120 generated layouts with no seat outside the hall or overlapping.',
  },
  {
    keywords: ['triagebot', 'agent', 'langgraph', 'gemini', 'pgvector', 'webhook', 'redis', 'github', 'issue', 'triage', 'spam'],
    answer: TERMINAL_COMMANDS.triagebot,
  },
  {
    keywords: ['lecturelens', 'rag', 'tutor', 'youtube', 'chromadb', 'bm25', 'rrf', 'ollama', 'eval', 'retrieval', 'hallucination'],
    answer: TERMINAL_COMMANDS.lecturelens,
  },
  {
    keywords: ['gurgaon', 'real estate', 'property', 'xgboost', 'price', 'r2', 'recommender', 'demo', 'live'],
    answer:
      'Gurgaon Real Estate Hub (live at gurgaon-estate-hub.vercel.app) is an XGBoost price model on 3,554 listings (R² 0.92) with an apartment recommender; interval coverage on unseen data rose from 61% to 82%.',
  },
  {
    keywords: ['mlops', 'drift', 'evidently', 'insurance', 'f1', 'roc', 'ecr', 'retrain'],
    answer: TERMINAL_COMMANDS.mlops,
  },
  {
    keywords: ['achievement', 'award', 'drone', 'certification', 'course', 'runner'],
    answer: TERMINAL_COMMANDS.achievements,
  },
  {
    keywords: ['education', 'college', 'degree', 'mit', 'mysore', 'graduate', '2027', 'cgpa'],
    answer: TERMINAL_COMMANDS.education,
  },
  {
    keywords: ['skill', 'tech', 'stack', 'language', 'python', 'framework', 'tool'],
    answer: TERMINAL_COMMANDS.stack,
  },
  {
    keywords: ['hire', 'role', 'available', 'email', 'contact', 'linkedin', 'github', 'phone', 'resume'],
    answer:
      "I'm open to AI/ML internships! Download my resume from the header or reach me at keerthi.narayan1980@gmail.com (+91-9606595604).",
  },
];

export function resolveTerminalQuery(rawInput) {
  const cleaned = rawInput.trim().toLowerCase();
  if (!cleaned) return '';

  if (TERMINAL_COMMANDS[cleaned]) {
    return TERMINAL_COMMANDS[cleaned];
  }

  const tokens = cleaned.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  let bestChunk = null;
  let bestScore = 0;

  for (const chunk of QA_CHUNKS) {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (cleaned.includes(kw)) {
        score += 2;
      } else if (tokens.some((t) => kw.startsWith(t) && t.length >= 3)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestChunk = chunk;
    }
  }

  if (bestChunk && bestScore >= 2) {
    return bestChunk.answer;
  }

  return "No direct match in local index. Try 'help', 'about', 'projects', 'stack', or ask about LectureLens, Gurgaon, TriageBot, MLOps, or my internship.";
}
