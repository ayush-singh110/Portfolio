/**
 * Central portfolio dataset for Ayush Singh.
 * Sourced from resume and https://github.com/ayush-singh110
 * Update `linkedinUrl` below once you want your LinkedIn profile linked.
 */
export const PROFILE = {
  name: "Ayush Singh",
  handle: "@ayush-singh110",
  tagline: "AI / ML Engineer · Deep Learning · NLP · GenAI & Agentic Systems",
  headlineLead: "Engineering intelligent",
  headlineItalic: "reliable",
  headlineTail: "AI systems.",
  summary:
    "Building production-ready ML pipelines, deep learning models, NLP systems, and stateful GenAI workflows.",
  location: "Gurgaon, Haryana, India",
  timezone: "Asia/Kolkata",
  email: "ayushsingh200411@gmail.com",
  githubUrl: "https://github.com/ayush-singh110",
  githubProfileRepoUrl: "https://github.com/ayush-singh110/ayush-singh110",
  linkedinUrl: "https://www.linkedin.com/in/ayush-singh-832050288/",
  avatarUrl: "https://avatars.githubusercontent.com/u/167702140?v=4?s=400",
  availability: "AI / ML · Deep Learning · NLP · GenAI",
};

export const TELEMETRY_HIGHLIGHTS = [
  {
    value: "42",
    suffix: "/ 6,912",
    label: "Flipkart GRIDLOCK 2.0",
    detail: "Top 0.6% national finish",
  },
  {
    value: "99.66%",
    suffix: "tokens saved",
    label: "Agent Tool Router",
    detail: "1,056 tools → Top 3 via FAISS + Cross-Encoder",
  },
  {
    value: "97.8%",
    suffix: "F1-score",
    label: "WebAegis ML Pipeline",
    detail: "11K+ samples · MLflow + FastAPI",
  },
  {
    value: "99.7%",
    suffix: "accuracy",
    label: "AI Text Detector",
    detail: "100-D Word2Vec + NLP Pipeline",
  },
];

export const DOMAINS = [
  { id: "all", label: "All Systems", count: 8 },
  { id: "genai", label: "GenAI & Agents", count: 3 },
  { id: "ml-ds", label: "ML & Data Science", count: 3 },
  { id: "dl-nlp", label: "Deep Learning & NLP", count: 2 },
];

export const PROJECTS = [
  {
    id: "agent-tool-router",
    index: "01",
    title: "Two-Stage Agent Tool Router",
    subtitle: "1,056 Tools → Top 30 → Top 3 Semantic Routing",
    domain: "genai",
    domainLabel: "GenAI & Agentic AI",
    featured: true,
    year: "GitHub Highlight",
    repoUrl: "https://github.com/ayush-singh110/Agent-Tool-Router",
    summary:
      "Solves prompt bloat and hallucinated tool calls when LLM agents scale past a thousand APIs by combining fast FAISS bi-encoder recall with deep cross-encoder reranking.",
    metrics: [
      { label: "Token Reduction", value: "99.66%" },
      { label: "Stage-1 Recall@30", value: "100.0%" },
      { label: "Rerank Hit@1 / MRR", value: "82.5% / 0.875" },
      { label: "Stage-1 Latency", value: "~2 ms" },
    ],
    stack: [
      "Python 3.11",
      "FAISS IndexFlatIP",
      "BAAI/bge-base-en-v1.5",
      "ms-marco-MiniLM-L-6-v2",
      "Cross-Encoder",
    ],
    highlights: [
      "Stage 1 embeds queries and 1,056 tool schemas with BGE-base and retrieves the top 30 candidates via inner-product FAISS search in ~2 ms.",
      "Stage 2 applies full query-tool token cross-attention using ms-marco-MiniLM-L-6-v2 (~400 ms) to surface only the top 3 definitive tools.",
      "Eliminates distractor confusion in agent prompts while slashing prompt token overhead by 99.66%.",
    ],
    pipeline: [
      {
        stage: "01 · Query Input",
        node: "User Intent & Task Prompt",
        detail: "Raw natural-language request entering an agent runtime with 1,056+ registered API tools.",
      },
      {
        stage: "02 · Bi-Encoder + FAISS",
        node: "bge-base-en-v1.5 → IndexFlatIP",
        detail: "Dense vector retrieval narrows 1,056 tools down to Top 30 candidates in ~2 ms with 100.0% Recall@30.",
      },
      {
        stage: "03 · Cross-Encoder",
        node: "ms-marco-MiniLM-L-6-v2 Reranker",
        detail: "Deep cross-attention scores query–tool pairs (~400 ms), hitting 82.5% Hit@1 and 0.875 MRR.",
      },
      {
        stage: "04 · Scoped Agent",
        node: "Top-3 Tool Injection",
        detail: "LLM receives only 3 relevant schemas—reducing prompt tokens by 99.66% and curbing tool hallucinations.",
      },
    ],
  },
  {
    id: "webaegis",
    index: "02",
    title: "WebAegis",
    subtitle: "End-to-End Phishing Website Detection & MLOps Platform",
    domain: "ml-ds",
    domainLabel: "ML & MLOps",
    featured: true,
    year: "Featured System",
    repoUrl: "https://github.com/ayush-singh110/networksecurity",
    summary:
      "Production-ready cybersecurity ML platform automating phishing risk assessment across 11K+ website samples with reproducible experiment tracking, SMOTE balancing, and real-time FastAPI inference.",
    metrics: [
      { label: "F1-Score", value: "97.8%" },
      { label: "Recall", value: "98.4%" },
      { label: "Precision", value: "97.2%" },
      { label: "Dataset Scale", value: "11K+ sites" },
    ],
    stack: [
      "Random Forest",
      "FastAPI",
      "MongoDB",
      "MLflow",
      "Beautiful Soup",
      "KNN Imputer",
      "SMOTE",
    ],
    highlights: [
      "Engineered a MongoDB-backed ETL pipeline for automated extraction, schema validation, preprocessing, and website feature engineering via Beautiful Soup.",
      "Handled missing telemetry using KNN Imputer and mitigated class imbalance with SMOTE prior to Random Forest training.",
      "Exposed RESTful prediction endpoints via FastAPI and integrated MLflow for experiment tracking, model versioning, and lifecycle governance.",
    ],
    pipeline: [
      {
        stage: "01 · Web Extraction",
        node: "Beautiful Soup + MongoDB ETL",
        detail: "Extracts URL, domain, IP, and port features from 11K+ websites into a validated MongoDB ingestion pipeline.",
      },
      {
        stage: "02 · Preprocessing",
        node: "KNN Imputer + SMOTE",
        detail: "Imputes missing feature values cleanly and balances benign vs. phishing class distributions.",
      },
      {
        stage: "03 · Modeling & Tracking",
        node: "Random Forest + MLflow",
        detail: "Trains and versions models in MLflow, achieving 97.8% F1-score, 97.2% precision, and 98.4% recall.",
      },
      {
        stage: "04 · Inference API",
        node: "FastAPI REST Service",
        detail: "Serves low-latency real-time phishing risk assessments via REST endpoints.",
      },
    ],
  },
  {
    id: "smart-resume-reviewer",
    index: "03",
    title: "Smart Resume Reviewer",
    subtitle: "Cloud-Native RAG Application for ATS Optimization",
    domain: "genai",
    domainLabel: "GenAI & RAG",
    featured: false,
    year: "Featured System",
    repoUrl: "https://github.com/ayush-singh110/resume_optimiser_genai",
    summary:
      "Retrieval-Augmented Generation system analyzing resumes against target roles to deliver semantic gap analysis, ATS scoring, and section-wise rewrite guidance.",
    metrics: [
      { label: "Inference LLM", value: "LLaMA-3.1-8B" },
      { label: "Vector Store", value: "FAISS" },
      { label: "Cloud Persistence", value: "S3 + DynamoDB" },
      { label: "Observability", value: "LangSmith" },
    ],
    stack: [
      "LangChain",
      "FAISS",
      "Nomic Embeddings",
      "Groq API",
      "AWS S3",
      "DynamoDB",
      "Docker",
      "LangSmith",
    ],
    highlights: [
      "Combined Nomic Embeddings with FAISS vector search and Groq-hosted LLaMA-3.1-8B-Instant for fast semantic retrieval and ATS-aligned critique.",
      "Implemented keyword gap detection, section-wise scoring, and automated optimization recommendations.",
      "Integrated AWS S3 for version-controlled resume storage, DynamoDB for metadata/ATS scores, Docker for containerization, and LangSmith for trace inspection.",
    ],
    pipeline: [
      {
        stage: "01 · Ingestion & Storage",
        node: "AWS S3 + Document Parser",
        detail: "Stores versioned resume artifacts in S3 and extracts structured text sections.",
      },
      {
        stage: "02 · Vector Indexing",
        node: "Nomic Embeddings → FAISS",
        detail: "Embeds resume chunks and job requirements for high-relevance semantic matching.",
      },
      {
        stage: "03 · RAG Reasoning",
        node: "LangChain + Groq LLaMA-3.1-8B",
        detail: "Evaluates keyword gaps, ATS compatibility, and section-level improvements in real time.",
      },
      {
        stage: "04 · Telemetry & Deploy",
        node: "DynamoDB + LangSmith + Docker",
        detail: "Persists scores in DynamoDB, traces LLM chains in LangSmith, and ships inside Docker.",
      },
    ],
  },
  {
    id: "ai-email-orchestrator",
    index: "04",
    title: "AI Email Orchestrator",
    subtitle: "Six-Node Stateful LangGraph Workflow with Human-in-the-Loop",
    domain: "genai",
    domainLabel: "Agentic Workflows",
    featured: false,
    year: "Featured System",
    repoUrl: "https://github.com/ayush-singh110/email_agent_orchestration",
    summary:
      "Stateful email automation platform converting unstructured requests into personalized, validated correspondence with checkpointed execution and human approval gates.",
    metrics: [
      { label: "Graph Topology", value: "6-Node DAG" },
      { label: "State Engine", value: "Checkpoints" },
      { label: "Safety Gate", value: "HITL Review" },
      { label: "Transport", value: "Gmail API" },
    ],
    stack: [
      "LangGraph",
      "FastAPI",
      "LLMs",
      "Gmail API",
      "Checkpointing",
      "Conditional Routing",
    ],
    highlights: [
      "Architected a six-node LangGraph state machine covering context retrieval, information extraction, draft generation, validation, and dispatch.",
      "Used conditional routing and checkpoint-based state persistence so workflows can pause, inspect, and resume reliably.",
      "Connected the Gmail API behind a human-in-the-loop (HITL) validation step for controlled, auditable email delivery.",
    ],
    pipeline: [
      {
        stage: "01 · Request Parse",
        node: "Context & Entity Extraction",
        detail: "Converts messy natural-language instructions into structured recipient, tone, and intent fields.",
      },
      {
        stage: "02 · Draft & Validate",
        node: "LLM Composer + Policy Check",
        detail: "Generates personalized drafts and routes through conditional validation nodes.",
      },
      {
        stage: "03 · HITL Checkpoint",
        node: "LangGraph State Pause",
        detail: "Persists graph state via checkpoints and awaits human confirmation before external side effects.",
      },
      {
        stage: "04 · Dispatch",
        node: "Gmail API Delivery",
        detail: "Resumes execution cleanly upon approval to send via the Gmail API.",
      },
    ],
  },
  {
    id: "ai-text-detector",
    index: "05",
    title: "AI Text Detector",
    subtitle: "Distinguishing Human vs. Synthetic Prose with Custom Word2Vec",
    domain: "dl-nlp",
    domainLabel: "NLP",
    featured: false,
    year: "GitHub README",
    repoUrl: "https://github.com/ayush-singh110/AI_TEXT_DETECTION",
    summary:
      "Lightweight NLP classification pipeline trained on custom 100-dimensional Word2Vec embeddings to separate AI-generated text from human writing with high accuracy.",
    metrics: [
      { label: "Accuracy", value: "99.7%" },
      { label: "Embeddings", value: "100-D Word2Vec" },
      { label: "Library", value: "Gensim + NLTK" },
      { label: "Classifier", value: "Decision Tree" },
    ],
    stack: ["Python", "Gensim", "Word2Vec", "NLTK", "Scikit-learn", "Decision Tree"],
    highlights: [
      "Trained custom 100-dimensional Word2Vec embeddings with Gensim directly on the corpus rather than relying on heavy transformer inference.",
      "Built normalized text preprocessing and document vectorization pipelines in Python.",
      "Achieved 99.7% classification accuracy on the benchmarked evaluation dataset.",
    ],
    pipeline: [
      {
        stage: "01 · Corpus Cleaning",
        node: "Tokenization & Normalization",
        detail: "Standardizes raw prose and extracts linguistic token sequences.",
      },
      {
        stage: "02 · Representation",
        node: "100-D Gensim Word2Vec",
        detail: "Learns dense domain word vectors and aggregates document embeddings.",
      },
      {
        stage: "03 · Classification",
        node: "Decision Tree Classifier",
        detail: "Separates human and AI-authored distributions at 99.7% test accuracy.",
      },
    ],
  },
  {
    id: "fake-real-face-detector",
    index: "06",
    title: "Real & Fake Face Detector",
    subtitle: "Convolutional Neural Network for Deepfake Image Forensics",
    domain: "dl-nlp",
    domainLabel: "Deep Learning · CV",
    featured: false,
    year: "Deep Learning",
    repoUrl: "https://github.com/ayush-singh110/Fake-And-Real-Image-Detector",
    summary:
      "Computer vision classifier using Convolutional Neural Networks (CNNs) to detect synthetic/manipulated faces from authentic photography for media verification.",
    metrics: [
      { label: "Architecture", value: "Custom CNN" },
      { label: "Task", value: "Binary Forensics" },
      { label: "Domain", value: "Computer Vision" },
      { label: "Target", value: "Deepfake Defense" },
    ],
    stack: ["Python", "TensorFlow / Keras", "CNN", "Computer Vision", "Jupyter"],
    highlights: [
      "Designed a CNN pipeline for spatial artifact detection across authentic vs. AI-synthesized face imagery.",
      "Applied image preprocessing, augmentation, and binary classification evaluation for deepfake screening.",
    ],
    pipeline: [
      {
        stage: "01 · Image Pipeline",
        node: "Resize, Normalize & Augment",
        detail: "Standardizes facial inputs for invariant convolutional feature extraction.",
      },
      {
        stage: "02 · Spatial Backbone",
        node: "Convolutional Feature Hierarchy",
        detail: "Captures subtle texture and synthesis artifacts characteristic of fake faces.",
      },
      {
        stage: "03 · Verdict",
        node: "Binary Real / Fake Head",
        detail: "Outputs calibrated Real vs. Fake predictions for media verification.",
      },
    ],
  },
  {
    id: "trader-behavior-insights",
    index: "07",
    title: "Crypto Trader Behavior Insights",
    subtitle: "Sentiment-Conditioned Quantitative Behavioral Analytics",
    domain: "ml-ds",
    domainLabel: "Data Science",
    featured: false,
    year: "Data Science",
    repoUrl: "https://github.com/ayush-singh110/Trader-Behavior-Insights",
    summary:
      "Quantitative exploration joining market-wide Fear & Greed Index regimes with transaction-level crypto trading history to uncover biases and behavioral trader archetypes.",
    metrics: [
      { label: "Signals", value: "Fear & Greed" },
      { label: "Granularity", value: "Tx-Level Data" },
      { label: "Output", value: "Archetypes" },
      { label: "Focus", value: "Bias Discovery" },
    ],
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Statistical EDA"],
    highlights: [
      "Correlated historical Fear & Greed sentiment shifts against realized trade execution and profitability metrics.",
      "Segmented traders into distinct behavioral archetypes and translated empirical patterns into strategy guardrails.",
    ],
    pipeline: [
      {
        stage: "01 · Regime Alignment",
        node: "Sentiment × Trade Log Join",
        detail: "Maps historical crypto transactions onto macro Fear & Greed sentiment regimes.",
      },
      {
        stage: "02 · Behavioral EDA",
        node: "Bias & Performance Profiling",
        detail: "Quantifies overtrading, drawdown sensitivity, and regime-dependent alpha.",
      },
      {
        stage: "03 · Segmentation",
        node: "Trader Archetypes",
        detail: "Groups behavioral cohorts and derives risk-adjusted strategy recommendations.",
      },
    ],
  },
  {
    id: "tensortonic-solutions",
    index: "08",
    title: "TensorTonic ML from Scratch",
    subtitle: "First-Principles Linear Algebra, Optimization & ML Implementations",
    domain: "ml-ds",
    domainLabel: "Foundations · ML",
    featured: false,
    year: "Continuous Practice",
    repoUrl: "https://github.com/ayush-singh110/TensorTonic-Solutions",
    summary:
      "Verified implementations of foundational machine learning, deep learning, and numerical computing algorithms written from scratch without high-level black-box shortcuts.",
    metrics: [
      { label: "Approach", value: "From Scratch" },
      { label: "Focus", value: "Core Math & ML" },
      { label: "Language", value: "Python / NumPy" },
      { label: "Status", value: "Auto-Synced" },
    ],
    stack: ["Python", "NumPy", "Linear Algebra", "Optimization", "Deep Learning Math"],
    highlights: [
      "Implements core vector operations, gradients, losses, and ML primitives directly in pure Python and NumPy.",
      "Complements DSA practice in C++ and production frameworks with deep mathematical fluency.",
    ],
    pipeline: [
      {
        stage: "01 · Specification",
        node: "Mathematical Formulation",
        detail: "Translates ML/DL equations into clean, vectorized NumPy specifications.",
      },
      {
        stage: "02 · Implementation",
        node: "Zero-Shortcut Python Kernels",
        detail: "Builds foundational tensor and optimization building blocks from first principles.",
      },
      {
        stage: "03 · Verification",
        node: "Automated Platform Sync",
        detail: "Validated against TensorTonic test suites for numerical correctness.",
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: "Generative AI & Agentic Systems",
    accent: "cyan",
    items: [
      "LangChain",
      "LangGraph",
      "FAISS",
      "RAG Pipelines",
      "Groq API",
      "Ollama",
      "LLaMA-3.1-8B",
      "Nomic Embeddings",
      "Bi/Cross-Encoder Routing",
      "LangSmith",
    ],
  },
  {
    category: "Machine Learning & Deep Learning",
    accent: "amber",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "Random Forest",
      "Optuna",
      "CNN / LSTM / ANN",
    ],
  },
  {
    category: "Data Science & NLP",
    accent: "amber",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "NLTK",
      "Gensim (Word2Vec)",
      "SMOTE",
      "KNN Imputer",
      "Beautiful Soup",
    ],
  },
  {
    category: "Backend, Cloud & MLOps",
    accent: "cyan",
    items: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "Docker",
      "MLflow",
      "AWS EC2",
      "AWS S3",
      "AWS DynamoDB",
      "AWS RDS / IAM",
    ],
  },
  {
    category: "Languages & Databases",
    accent: "neutral",
    items: [
      "Python",
      "C++ (DSA)",
      "Java",
      "SQL",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Git & GitHub",
    ],
  },
];

export const CREDENTIALS = [
  {
    kind: "Achievement",
    period: "Rank 42 / 6,912",
    title: "Flipkart GRIDLOCK 2.0",
    org: "National Engineering & Problem-Solving Challenge",
    detail: "Placed in the top 0.6% out of 6,912 competing participants.",
  },
  {
    kind: "Achievement",
    period: "Top 200 / 1,400+",
    title: "Shell Data Science Hackathon",
    org: "Shell",
    detail: "Secured Top 200 standing among 1,400+ data science teams.",
  },
  {
    kind: "Achievement",
    period: "Top 200 / 1,200+",
    title: "Zelestra Data Science Hackathon",
    org: "Zelestra",
    detail: "Achieved Top 200 rank among 1,200+ participating teams.",
  },
  {
    kind: "Certification",
    period: "2025",
    title: "OCI Certified Generative AI Professional",
    org: "Oracle Cloud Infrastructure",
    detail: "Verified credential covering LLMs, RAG, fine-tuning, and enterprise GenAI deployment.",
  },
  {
    kind: "Certification",
    period: "NPTEL",
    title: "Cloud Computing",
    org: "NPTEL / IIT",
    detail: "Foundations of cloud virtualization, distributed systems, and scalable infrastructure.",
  },
];

export const CRAFT_NOTE = {
  title: "Playerr",
  repoUrl: "https://github.com/ayush-singh110/Playerr",
  description:
    "Outside AI pipelines, I also enjoy tactile UI craft — like Playerr, a vinyl-inspired always-on-top Windows music overlay with a spinning album-art disc and cover-matched ambient lighting.",
};
