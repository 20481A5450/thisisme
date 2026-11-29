/* Experience: Marelli production engineering, Smollan Google backend internship,
   the GCP deployment defect case study, and academic background.
   Part of the portfolio's data layer. Edit here; every view (web, terminal,
   explorer, world) reads from these files. */

export interface StatNumber {
  value: number;
  suffix: string;
  label: string;
  note: string;
  decimals?: number;
}

export interface PipelineStage {
  stage: string;
  text: string;
  alert?: boolean;
  ok?: boolean;
}

export interface Role {
  id: string;
  company: string;
  title: string;
  place: string;
  period: string;
  summary: string;
  bullets?: string[];
}

export const numbers: StatNumber[] = [
  { value: 1.5, suffix: ' years', label: 'experience in industry', note: 'Marelli', decimals: 1 },
  { value: 50, suffix: '+', label: 'REST APIs built & tested', note: 'FastAPI / GCP for Google' },
  { value: 90, suffix: '%+', label: 'service uptime maintained', note: 'GCP health monitoring' },
  { value: 5, suffix: '+', label: 'cloud services integrated', note: 'Firestore, BigQuery, App Engine' },
  { value: 1, suffix: '', label: 'core domain focus', note: 'AI, Data Science & Automotive' },
  { value: 2024, suffix: '', label: 'B.Tech graduation', note: 'AI & Data Science, SRGEC' },
];

export const pipeline: PipelineStage[] = [
  { stage: 'Deployment', text: 'A microservice update is deployed to GCP App Engine for internal testing.' },
  { stage: 'Service Failure', text: 'Automated health monitoring triggers an alert: scheduled checks and auth requests begin failing on the live instance.', alert: true },
  { stage: 'Investigation', text: 'Trace request logs across App Engine and Firestore to isolate the discrepancy between local code and the cloud environment.' },
  { stage: 'Root Cause', text: 'Identify that a hardcoded local timezone offset in timestamp serialization broke when executed on cloud container instances running in UTC.' },
  { stage: 'Patch & Tests', text: 'Refactor datetime handling to standardized UTC format with PyTest test coverage simulating multi-region runtime environments.' },
  { stage: 'Validation', text: 'Validate endpoints using FastAPI auto-generated Swagger (OpenAPI) docs and verify against Firestore transactions.' },
  { stage: 'Protected', text: 'Redeployed successfully. Automated health checks confirm 90%+ uptime with zero regression.', ok: true },
];

export const workBullets = [
  'Working at Marelli, a leading automotive company, contributing in a professional engineering environment for 1.5 years.',
  'Developing and supporting technology-driven solutions within the automotive domain.',
  'Applying AI and data science thinking to real-world industrial settings.',
  'Continuing to build technical depth in machine learning, analytics and intelligent systems.',
];

export const roles: Role[] = [
  {
    id: 'marelli',
    company: 'Marelli',
    title: 'Engineer / AI & Data Science Focus',
    place: 'Bangalore, Karnataka, India',
    period: 'Aug 2024 – Present',
    summary: 'Working at Marelli, contributing to engineering solutions, data analytics, and intelligent systems in an automotive environment.',
    bullets: [
      'Contributing to technology-driven solutions within the automotive domain.',
      'Applying machine learning and data science thinking to industrial challenges.',
      'Developing data pipelines, analytical workflows, and automated tooling.',
    ],
  },
  {
    id: 'smollan',
    company: 'Smollan',
    title: 'Backend Engineer Intern',
    place: 'Remote, India',
    period: 'Jul 2024 – May 2025',
    summary: 'Built microservices and 50+ REST API endpoints (Python, FastAPI, Firebase, BigQuery) for Google internal projects on GCP, deployed scalable data pipelines, and achieved 90%+ uptime.',
    bullets: [
      'Designed microservices-style backend with separate services to authenticate users and their requests to access GCP-hosted Firestore (NoSQL) database storing JSON data.',
      'Built and tested 50+ REST API endpoints (Python, FastAPI, Firebase, BigQuery) for Google internal projects; deployed on App Engine with Docker.',
      'Achieved 90%+ uptime by optimizing API performance and deploying a GCP health-monitoring service with scheduled validation checks and dashboards.',
      'Built scalable data pipelines for real-time synchronization and analysis of user data across 5+ GCP services.',
      'Root-caused a failing deployed service across code and deployment (a hardcoded timezone broke on the deployed instance) and resolved it.',
      'Wrote PyTest test suites for API scenarios and used FastAPI auto-generated Swagger (OpenAPI) docs to document and validate endpoints.',
    ],
  },
  {
    id: 'college',
    company: 'Seshadri Rao Gudlavallu Engineering College',
    title: 'B.Tech, Artificial Intelligence and Data Science',
    place: 'Gudlavalleru, Andhra Pradesh, India',
    period: '2020 – 2024',
    summary: 'Completed Bachelor of Technology degree in Artificial Intelligence and Data Science with coursework in intelligent systems, machine learning, and computational analytics.',
  },
];
