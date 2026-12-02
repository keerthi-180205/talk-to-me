export const ROLES = [
  'RAG systems',
  'retrieval and ranking',
  'MLOps pipelines',
  'edge AI vision',
];

export const PROFILE = {
  name: 'Keerthi N',
  eyebrow: 'ML ENGINEER · BENGALURU · CLASS OF 2027',
  headlinePrefix: 'I build AI systems that are ',
  headlineEmphasis: 'measured',
  headlineSuffix: ', not guessed.',
  subtitle:
    'Computer Science undergraduate (2027) building LLM applications and retrieval and ranking systems end to end, and proving them with evals I write myself.',
  availability: 'Open to AI/ML internships',
  currentRoleShort: 'Edge AI Intern @ ProEmbysis',
  collegeShort: 'Maharaja Institute of Technology, Mysore',
  location: 'Mysore, Karnataka, India',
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
    id: 'lecturelens',
    num: '01',
    tag: 'FEATURED · GENAI',
    shortTag: 'GENAI',
    metric: '20/20 retrieval',
    metricBig: '20/20',
    metricLabel: 'top-1 lesson retrieval',
    name: 'LectureLens: AI Tutor for YouTube Courses',
    summary:
      'Local-first RAG tutor (Gemma 3 4B and bge-m3 via Ollama on a 4 GB GPU) that answers questions on a YouTube course and links each answer to exact video moments.',
    evidence:
      'Hybrid retrieval (vector + BM25, RRF) across 488 chunks (~5.5 hrs) ranked the right lesson first on 20/20 covered questions vs 17/20 vector-only and 12/20 keyword-only; 65 automated tests.',
    stack: 'Python · FastAPI · React · TypeScript · Ollama · ChromaDB · SQLite',
    github: 'https://github.com/keerthi-180205/lecturelens',
    liveDemo: null,
    problem: 'Long YouTube courses are hard to search, verify, and revise.',
    built:
      'Indexed 488 overlapping caption chunks (~5.5 hours) in ChromaDB and fused vector + BM25 search with reciprocal rank fusion. Added Gemma 3 4B via Ollama for timestamp-linked answers, structured JSON quizzes with a second pass filtering wrong answer keys, and an 8-endpoint FastAPI backend + React/TypeScript UI with 65 automated tests.',
    result:
      'Ranked the correct lesson first on 20/20 covered test questions, compared to 17/20 for vector-only and 12/20 for keyword-only.',
  },
  {
    id: 'gurgaon',
    num: '02',
    tag: 'ML · LIVE',
    shortTag: 'ML · LIVE',
    metric: '0.92 R²',
    metricBig: '0.92 R²',
    metricLabel: 'across 3,554 listings',
    name: 'Gurgaon Real Estate Hub',
    summary:
      'XGBoost price prediction on 3,554 Gurgaon listings, paired with a React + FastAPI app featuring six analytics views and a top-5 apartment recommender.',
    evidence:
      'Geo-coordinates cut 10-fold CV error from ₹47.8L to ₹45.8L across all folds; calibrated quantile ranges raised unseen listing coverage from 61% to 82%.',
    stack: 'Python · XGBoost · scikit-learn · FastAPI · React · TypeScript · Docker',
    github: 'https://github.com/keerthi-180205/real-estate-integellence-system',
    liveDemo: 'https://gurgaon-estate-hub.vercel.app/',
    problem:
      'Buyers struggle to judge whether a Gurgaon listing is fairly priced and how wide the uncertainty band really is.',
    built:
      'Trained an XGBoost model on log price using location coordinates as features, replaced fixed intervals with calibrated quantile price ranges, and shipped a Dockerized React + FastAPI app with six analytics views and a top-5 apartment recommender.',
    result:
      'R² 0.92 with a ₹45 lakh mean error on unseen listings (average price ₹2.44 crore), and 82% interval coverage (up from 61%).',
  },
  {
    id: 'triagebot',
    num: '03',
    tag: 'BACKEND · IN PROGRESS',
    shortTag: 'BACKEND',
    metric: 'E2E',
    metricBig: 'E2E',
    metricLabel: 'webhook → redis → worker',
    name: 'TriageBot: GitHub Issue Automation Backend',
    summary:
      'Asynchronous backend where a FastAPI webhook verifies and queues GitHub issue events in Redis (arq) for processing by a separate worker.',
    evidence:
      'HMAC-SHA256 verification with constant-time comparison and unique delivery IDs with PostgreSQL ON CONFLICT keep event handling idempotent and recoverable.',
    stack: 'Python · FastAPI · PostgreSQL · SQLAlchemy · Redis (arq) · Docker Compose · pytest',
    github: 'https://github.com/keerthi-180205/triagebot',
    liveDemo: null,
    problem:
      'GitHub can deliver duplicate webhooks and expects fast acknowledgement, so synchronous or non-idempotent processing breaks issue automation.',
    built:
      'Built an async FastAPI webhook with constant-time HMAC-SHA256 verification that enqueues events in Redis (arq) for a separate worker, backed by PostgreSQL ON CONFLICT delivery IDs for idempotency and redelivery recovery.',
    result:
      'End-to-end webhook → queue → idempotent worker pipeline complete with pytest coverage; LLM triage agent in progress.',
  },
  {
    id: 'mlops',
    num: '04',
    tag: 'MLOPS',
    shortTag: 'MLOPS',
    metric: '0.85 ROC-AUC',
    metricBig: '0.85',
    metricLabel: 'ROC-AUC on 95K rows',
    name: 'Drift-Aware MLOps Pipeline',
    summary:
      'End-to-end ML pipeline on 381K insurance records with Evidently drift detection that triggers retraining and promotes models only when F1 improves.',
    evidence:
      'Caught an evaluation flaw that inflated F1 from 0.42 to 0.93, tuned threshold to 0.45 F1, and hit 0.85 ROC-AUC with 80% recall on a 95K-row test set.',
    stack: 'Python · scikit-learn · Evidently · FastAPI · MongoDB · AWS (S3, ECR) · Docker · GitHub Actions',
    github: 'https://github.com/keerthi-180205/vehicle-insurance-data-pipeline',
    liveDemo: null,
    problem:
      'Production models silently degrade under data drift, and leaked or resampled validation splits hide true classifier performance.',
    built:
      'Built a MongoDB-to-S3 training and inference pipeline monitored by Evidently drift checks, automated Docker builds to Amazon ECR via GitHub Actions, and served predictions through FastAPI.',
    result:
      '0.85 ROC-AUC and 80% recall on 95K test rows after fixing resampled test leakage (0.93 inflated → 0.42 actual → 0.45 tuned F1).',
  },
];

export const STACK = [
  'Python',
  'FastAPI',
  'PyTorch',
  'XGBoost',
  'scikit-learn',
  'ChromaDB',
  'Ollama',
  'BM25 + RRF',
  'PostgreSQL',
  'Redis',
  'Docker',
  'React',
  'TypeScript',
  'Evidently',
  'AWS (S3, ECR, EC2)',
  'OpenCV',
];

export const APPROACH = [
  {
    numeral: 'i.',
    title: 'Build end to end',
    body: 'From data pipelines and embeddings to FastAPI backends, React/TypeScript UIs, Docker, tests, and CI/CD.',
  },
  {
    numeral: 'ii.',
    title: 'Prove it with evals',
    body: 'I write the evaluation script before trusting a change. Hybrid search won 20/20 on LectureLens vs 17/20 vector-only.',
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
    title: 'Edge AI Intern · ProEmbysis Pvt Ltd',
    description:
      'Built a PCB board variant classification system using OpenCV and CNNs across 4 variants (800-image dataset) at 90%+ accuracy; explored sensor anomaly detection for resource-constrained edge devices.',
    active: true,
  },
  {
    period: '2025 – PRESENT · YOUTUBE',
    title: 'Coding Kannadiga',
    description:
      'Teaching programming, data science, and machine learning in Kannada and English while documenting practical project builds.',
    active: false,
  },
  {
    period: '2023 – 2027 · MYSORE',
    title: 'B.E. Computer Science & Engineering, MIT Mysore',
    description:
      'Maharaja Institute of Technology, Mysore · 3D Drone Simulation Runner-Up (autonomous navigation) · Data Science Course (CodeWithHarry).',
    active: false,
  },
];

export const TOOLKIT = [
  {
    title: 'LLMS & RETRIEVAL',
    items: [
      'Prompt Engineering',
      'Structured Outputs (JSON)',
      'RAG',
      'Hybrid Search (Vector + BM25, RRF)',
      'Embeddings (bge-m3)',
      'ChromaDB',
      'Ollama',
      'LLM Evaluation',
    ],
  },
  {
    title: 'ML, RANKING & RECOMMENDATION',
    items: [
      'Scikit-learn',
      'XGBoost',
      'PyTorch',
      'CNNs',
      'Recommender Systems',
      'Model Evaluation',
      'Evidently',
    ],
  },
  {
    title: 'BACKEND & WEB',
    items: [
      'Python',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'SQLAlchemy',
      'SQLite',
      'MongoDB',
      'Redis',
      'React',
      'TypeScript',
      'SQL',
    ],
  },
  {
    title: 'DEVOPS & TOOLS',
    items: [
      'Docker',
      'Docker Compose',
      'GitHub Actions (CI/CD)',
      'Git',
      'pytest',
      'AWS (S3, ECR, EC2)',
      'Vercel',
    ],
  },
];

export const TERMINAL_COMMANDS = {
  help: 'Commands: about · projects · lecturelens · gurgaon · triagebot · mlops · stack · experience · achievements · contact · clear',
  about:
    'Keerthi N — CSE undergraduate (2027) & Edge AI Intern at ProEmbysis, Bengaluru. Building LLM apps, retrieval/ranking systems, and Python backends proved with evals.',
  projects:
    '01 LectureLens: local RAG tutor, 20/20 retrieval (GitHub)\n02 Gurgaon Real Estate Hub: 0.92 R², top-5 recommender (Live Demo + GitHub)\n03 TriageBot: async GitHub webhook -> Redis worker (GitHub)\n04 Drift-Aware MLOps Pipeline: 0.85 ROC-AUC on 95K rows (GitHub)',
  lecturelens:
    'Local-first RAG tutor (Gemma 3 4B + bge-m3 via Ollama) · 488 chunks in ChromaDB · hybrid BM25 + vector RRF scored 20/20 vs 17/20 vector-only · 8 FastAPI endpoints · 65 tests.',
  gurgaon:
    'XGBoost on 3,554 Gurgaon listings · R² 0.92, ₹45L MAE, 82% calibrated quantile range coverage · React + FastAPI app with 6 analytics views & top-5 recommender · live on Vercel.',
  triagebot:
    'Async GitHub issue automation · FastAPI HMAC-SHA256 webhook -> Redis (arq) queue -> idempotent PostgreSQL ON CONFLICT worker.',
  mlops:
    '381K insurance records · MongoDB -> AWS S3 -> Evidently drift detection -> FastAPI + Docker + Amazon ECR via GitHub Actions · 0.85 ROC-AUC, 80% recall on 95K test rows.',
  stack:
    'Python · FastAPI · Ollama · ChromaDB · PyTorch · XGBoost · scikit-learn · PostgreSQL · Redis · Docker · GitHub Actions · AWS · React · TypeScript',
  experience:
    'Edge AI Intern @ ProEmbysis Pvt Ltd, Bengaluru (Aug 2026–Present): CNN + OpenCV classifying 4 PCB variants across 800 images at 90%+ accuracy + edge sensor anomaly detection.',
  achievements:
    '3D Drone Simulation: Runner-Up (autonomous navigation) · Data Science Course (CodeWithHarry).',
  education:
    'B.E. Computer Science & Engineering · Maharaja Institute of Technology, Mysore (2023–2027).',
  contact:
    'keerthi.narayan1980@gmail.com · +91-9606595604 · github.com/keerthi-180205 · linkedin.com/in/keerthi-n-tech',
};

const QA_CHUNKS = [
  {
    keywords: ['intern', 'internship', 'proembysis', 'work', 'experience', 'pcb', 'vision', 'edge'],
    answer:
      'Edge AI Intern at ProEmbysis Pvt Ltd (Bengaluru, Aug 2026–Present): built a PCB variant classifier (OpenCV + CNNs, 4 variants, 800 images, 90%+ accuracy) and explored edge sensor anomaly detection.',
  },
  {
    keywords: ['lecturelens', 'rag', 'tutor', 'youtube', 'chromadb', 'bm25', 'rrf', 'ollama', 'eval', 'retrieval', 'quiz'],
    answer:
      'LectureLens indexes 488 overlapping chunks (~5.5 hrs) in ChromaDB, fuses vector + BM25 search via RRF, and uses Gemma 3 4B (Ollama) for timestamp-linked answers and JSON quizzes. Scored 20/20 on covered test questions with 65 automated tests.',
  },
  {
    keywords: ['gurgaon', 'real estate', 'property', 'xgboost', 'price', 'r2', 'recommender', 'demo', 'live'],
    answer:
      'Gurgaon Real Estate Hub (live at gurgaon-estate-hub.vercel.app) uses XGBoost on 3,554 listings (R² 0.92, ₹45L MAE, 82% quantile coverage) with 6 analytics views and a top-5 apartment recommender.',
  },
  {
    keywords: ['triagebot', 'webhook', 'redis', 'arq', 'github', 'queue', 'worker', 'postgres', 'hmac'],
    answer:
      'TriageBot verifies GitHub HMAC-SHA256 webhooks in FastAPI, queues jobs in Redis (arq), and uses unique delivery IDs with PostgreSQL ON CONFLICT for idempotent worker processing.',
  },
  {
    keywords: ['mlops', 'drift', 'evidently', 'insurance', 'f1', 'roc', 's3', 'ecr', 'retrain'],
    answer:
      'Drift-Aware MLOps Pipeline trains on 381K records, triggers retraining via Evidently drift detection, and serves via FastAPI + Docker + AWS ECR/S3. Reached 0.85 ROC-AUC and 80% recall on 95K test rows.',
  },
  {
    keywords: ['achievement', 'award', 'drone', 'certification', 'course'],
    answer: TERMINAL_COMMANDS.achievements,
  },
  {
    keywords: ['education', 'college', 'degree', 'mit', 'mysore', 'graduate', '2027'],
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
