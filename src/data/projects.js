/**
 * projects.js — Project data + tech stack data
 */

export const PROJECTS = {
  gridshield: {
    name: 'GridShield AI',
    tagline: 'Power Outage Prediction System',
    description:
      'Three-student B.Tech thesis prototype for compound-weather outage-risk modeling. The evaluated system is a calibrated XGBoost/LightGBM ensemble; an LSTM-with-attention branch is implemented separately. Headline benchmark metrics use physics-informed synthetic outage targets.',
    architecture: `Data Sources          ML Pipeline              Serving
─────────────     ──────────────────     ──────────
NOAA Storms  ─┐   ┌─ XGBoost ──────┐   FastAPI
EAGLE-I      ─┤   │  LightGBM ─────┼─→ WebSocket
ERCOT Grid   ─┼─→ │  LSTM+Attention┘   Next.js
Census ACS   ─┤   │                     Dashboard
NWS Alerts   ─┘   └─ Meta-Learner ──→ Calibrated
                     (Stacking)        Uncertainty`,
    metrics: [
      { value: '0.967', label: 'Synthetic-target AUC' },
      { value: '0.947', label: 'F1 Score' },
      { value: '138', label: 'Features' },
      { value: '57', label: 'Tests' },
    ],
    tags: [
      'XGBoost', 'LightGBM', 'LSTM', 'FastAPI',
      'H3 Spatial', 'SHAP', 'TimescaleDB', 'Docker', 'Prometheus',
    ],
    demoUrl: 'https://darthaether.github.io/outage-prediction-system/',
    githubUrl: 'https://github.com/DarthAether/outage-prediction-system',
    color: '#f59e0b',
  },
  threatsight: {
    name: 'ThreatSight',
    tagline: 'AI Security Surveillance Platform',
    description:
      'Computer-vision security prototype with YOLOv5/ONNX weapon detection, DeepFace-based face matching, multi-channel alerting, authentication, and observability components.',
    architecture: `Camera Sources        Detection Pipeline       Alert System
──────────────     ──────────────────     ────────────
USB Camera  ─┐     ┌─ YOLOv5 ───────┐   Email
RTSP Stream ─┼──→  │  ONNX Runtime  │─→ WebSocket
             │     └────────────────┘   Webhook
             │     ┌─ DeepFace ─────┐   Sound
             └──→  │  Face Store DB │
                   └────────────────┘
                          ↓
                   Event Bus → Audit Log → PostgreSQL`,
    metrics: [
      { value: '4', label: 'Alert Channels' },
      { value: '3', label: 'Weapon Classes' },
      { value: '11', label: 'Prometheus Metrics' },
      { value: '2', label: 'Inference Backends' },
    ],
    tags: [
      'YOLOv5', 'ONNX Runtime', 'DeepFace', 'FastAPI',
      'PostgreSQL', 'Redis', 'Prometheus', 'Grafana', 'Docker',
    ],
    demoUrl: 'https://darthaether.github.io/threat-identification-system/',
    githubUrl: 'https://github.com/DarthAether/threat-identification-system',
    color: '#f43f5e',
  },
  iotguard: {
    name: 'IoTGuard',
    tagline: 'IoT Command Security Platform',
    description:
      'IoT command-security prototype combining a rule-based analysis engine with Google Gemini-assisted risk explanations, MQTT integration, audit logging, and role-based device permissions.',
    architecture: `IoT Command           Analysis Pipeline        Execution
───────────        ──────────────────     ──────────
User Input ──→ Security Rules Engine     Execute
               (Regex Pattern Match)     ──or──
                      ↓                  Block
               Gemini AI Analysis ──→    ↓
               (Risk Assessment)      MQTT Bridge
                      ↓                  ↓
               Risk: NONE/LOW/MED/    IoT Device
                     HIGH/CRITICAL
                      ↓
               Audit Log → PostgreSQL`,
    metrics: [
      { value: '5', label: 'Device Types' },
      { value: '5', label: 'Risk Levels' },
      { value: '2', label: 'Analysis Paths' },
      { value: '1', label: 'MQTT Bridge' },
    ],
    tags: [
      'Gemini AI', 'MQTT', 'FastAPI', 'PostgreSQL',
      'Redis', 'Prometheus', 'Grafana', 'Docker', 'Pydantic',
    ],
    demoUrl: 'https://darthaether.github.io/IoTGuard/',
    githubUrl: 'https://github.com/DarthAether/IoTGuard',
    color: '#06b6d4',
  },
  'slurm-lab': {
    name: 'slurm-lab',
    tagline: 'HPC scheduling and job accounting',
    description:
      'A two-node Slurm cluster in Docker Compose with debug and batch partitions, a per-user job limit, and MariaDB accounting. GitHub Actions verified startup from empty volumes, an MPI job, backup and restore, and a Grafana dashboard. A Qiskit Aer job array records wall time and Slurm MaxRSS for 10–24 qubits.',
    architecture: `Login → Slurm controller → compute1 / compute2
                  └→ slurmdbd → MariaDB

Slurm commands → Exporter → Prometheus → Grafana`,
    metrics: [
      { value: '2', label: 'Compute nodes' },
      { value: '15', label: 'Simulation tasks' },
      { value: '~366 MiB', label: 'Sampled MaxRSS at 24 qubits' },
    ],
    tags: ['Slurm', 'Docker Compose', 'MariaDB', 'Prometheus', 'Grafana', 'Qiskit Aer'],
    demoUrl: 'https://github.com/DarthAether/slurm-lab/actions/runs/46528503247',
    demoLabel: 'Verified Run',
    githubUrl: 'https://github.com/DarthAether/slurm-lab',
    color: '#34d399',
  },
  actlens: {
    name: 'actlens',
    tagline: 'Bilingual retrieval over the EU AI Act',
    description:
      'A LangGraph agent that answers questions in English or German using the official EUR-Lex text. It combines local keyword and vector search, then checks the model’s quotations against the cited passages. The published checks cover retrieval. Generating answers requires a configured chat model.',
    architecture: `English or German question
        ↓
Language detection → Keyword + vector search
        ↓
LangGraph → Configured chat model
        ↓
Validate quotations → Answer or abstain`,
    metrics: [
      { value: '113', label: 'Articles per edition' },
      { value: '2', label: 'Language editions' },
    ],
    tags: ['Python', 'LangGraph', 'BM25', 'FastEmbed'],
    demoUrl: 'https://github.com/DarthAether/actlens#evaluation',
    demoLabel: 'Retrieval Checks',
    githubUrl: 'https://github.com/DarthAether/actlens',
    color: '#818cf8',
  },
}

export const TECH_DATA = {
  xgboost: {
    name: 'XGBoost',
    desc: 'Gradient-boosted decision trees for tabular outage-risk modeling. The 0.967 headline AUC is from the thesis synthetic-target benchmark and is reported with that limitation.',
    projects: ['GridShield AI', 'Credit Risk XAI'],
  },
  lightgbm: {
    name: 'LightGBM',
    desc: 'Histogram-based gradient boosting for fast training on 138 engineered features. Second model in the stacking ensemble with leaf-wise growth strategy.',
    projects: ['GridShield AI'],
  },
  pytorch: {
    name: 'PyTorch',
    desc: 'LSTM with multi-head self-attention for sequential weather patterns. MC Dropout for uncertainty quantification in the temporal model branch.',
    projects: ['GridShield AI', 'ThreatSight'],
  },
  fastapi: {
    name: 'FastAPI',
    desc: 'Async REST API layer used across the portfolio prototypes, with Pydantic schemas, OpenAPI documentation, authentication, and WebSocket components where applicable.',
    projects: ['GridShield AI', 'ThreatSight', 'IoTGuard'],
  },
  threejs: {
    name: 'Three.js',
    desc: 'WebGL particle constellation in the portfolio hero. 1000 particles with proximity-based connections and mouse-reactive rotation.',
    projects: ['This Portfolio'],
  },
  gsap: {
    name: 'GSAP',
    desc: 'ScrollTrigger-driven animations throughout this portfolio. Text reveals, section fades, counter animations, and smooth scroll integration with Lenis.',
    projects: ['This Portfolio'],
  },
  docker: {
    name: 'Docker',
    desc: 'Containerized development and service orchestration using Dockerfiles and Docker Compose across the larger portfolio projects.',
    projects: ['GridShield AI', 'ThreatSight', 'IoTGuard'],
  },
  postgresql: {
    name: 'PostgreSQL',
    desc: 'Relational storage in the backend projects, including TimescaleDB time-series structures for GridShield and SQLAlchemy/Alembic workflows.',
    projects: ['GridShield AI', 'ThreatSight', 'IoTGuard'],
  },
  redis: {
    name: 'Redis',
    desc: 'Caching and messaging support for API responses, real-time updates, rate limiting, and alert deduplication in selected projects.',
    projects: ['GridShield AI', 'ThreatSight', 'IoTGuard'],
  },
  prometheus: {
    name: 'Prometheus',
    desc: 'Instrumentation and dashboard experiments for detection latency, throughput, alerting, and service health.',
    projects: ['GridShield AI', 'ThreatSight', 'IoTGuard'],
  },
  shap: {
    name: 'SHAP',
    desc: 'SHapley Additive exPlanations for model interpretability. Feature importance analysis on 138 features in GridShield and credit risk predictions.',
    projects: ['GridShield AI', 'Credit Risk XAI'],
  },
  onnx: {
    name: 'ONNX Runtime',
    desc: 'ONNX Runtime provides an optional CPU inference path for the ThreatSight detector alongside native PyTorch.',
    projects: ['ThreatSight'],
  },
  typescript: {
    name: 'TypeScript',
    desc: 'Strongly-typed JavaScript for production applications. Used across the full stack at VTAG Software with Next.js, React, NestJS, and Playwright test suites.',
    projects: ['VTAG Software'],
  },
  react: {
    name: 'React',
    desc: 'Component-based UI library for building interactive dashboards. Broker portal, property management, and lead attribution interfaces at VTAG Software.',
    projects: ['VTAG Software'],
  },
  nextjs: {
    name: 'Next.js',
    desc: 'React meta-framework with SSR and file-based routing. Production frontend for broker dashboards and property management at VTAG Software.',
    projects: ['VTAG Software', 'GridShield AI'],
  },
  nestjs: {
    name: 'NestJS',
    desc: 'Enterprise Node.js framework with dependency injection, decorators, and module system. Backend services for the Senior Living platform at VTAG Software.',
    projects: ['VTAG Software'],
  },
  graphql: {
    name: 'GraphQL',
    desc: 'Query language for APIs with typed schemas. Used with NestJS and Prisma for efficient data fetching across VTAG Software platforms.',
    projects: ['VTAG Software'],
  },
  playwright: {
    name: 'Playwright',
    desc: 'Cross-browser end-to-end testing used during my VTAG internship to cover critical user flows and regression scenarios.',
    projects: ['VTAG Software'],
  },
}
