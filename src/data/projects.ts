/* Projects data layer. Edit entries; UI reads from here. */

import type { Lane } from './timeline';

export type ProjectStatus = 'shipped' | 'in-progress' | 'in-development' | 'prototype' | 'archive';

export interface Project {
  id: string;
  /** Short command name used by the terminal: `open <cmd>` */
  cmd: string;
  name: string;
  lane: Lane;
  status: ProjectStatus;
  statusLabel: string;
  period: string;
  /** Section on the web page. */
  anchor: string;
  summary: string;
  facts: string[];
  /** Only technologies confirmed by source code or the CV. */
  tech: string[];
  links: { label: string; url: string; note?: string }[];
}

export const projects: Project[] = [
  // Existing core projects
  {
    id: 'lexora',
    cmd: 'lexora',
    name: 'LexoraAI',
    lane: 'ai',
    status: 'shipped',
    statusLabel: 'Live · open-source release in preparation',
    period: '2025 – present',
    anchor: 'lexora',
    summary: 'A privacy‑first AI document workspace: read‑aloud with karaoke highlighting, voice commands, an AI companion that explains selected text, and 40+ document tools.',
    facts: ['100K+ pageviews', '6.7M+ requests served (Cloudflare analytics)', 'Built solo: front end, back end, LLM integration, hosting, analytics', 'Free tools run in the browser; server features ask first and delete afterwards'],
    tech: ['LLM integration', 'In-browser document processing', 'Cloudflare'],
    links: [{ label: 'lexoraai.online', url: 'https://lexoraai.online' }],
  },
  {
    id: 'atlas',
    cmd: 'atlas',
    name: 'Atlas',
    lane: 'ai',
    status: 'in-progress',
    statusLabel: 'Design and build in progress · not released',
    period: 'now',
    anchor: 'atlas',
    summary: 'An evolving enterprise AI automation architecture that grows out of the LexoraAI work: agents act through tools, every action is checked, risky ones wait for a person, and everything is audited.',
    facts: ['LLM gateway with bring‑your‑own enterprise credentials', 'Durable workflows on LangGraph', 'Agents act through MCP tools', 'Verification, risk scoring, human approval, audit log', 'Multi‑tenancy, persistence, billing'],
    tech: ['LangGraph', 'MCP'],
    links: [],
  },
  {
    id: 'ownvoicz',
    cmd: 'ownvoicz',
    name: 'ownVoicz',
    lane: 'ai',
    status: 'in-development',
    statusLabel: 'In development',
    period: '2025 – present',
    anchor: 'ownvoicz',
    summary: 'Own your voice. Use it anywhere. Voice ID at the centre, with five planned pillars: Voice Studio, Voice Platform, Voice SDK, Offline Runtime and AI Research.',
    facts: ['Voice ID as the identity primitive', 'Pillars are roadmap, not released features'],
    tech: [],
    links: [{ label: 'ownvoicz.com', url: 'https://ownvoicz.com' }],
  },
  // New projects requested by the user
  {
    id: 'fishery-advisory',
    cmd: 'fishery',
    name: 'Fishery Advisory Services',
    lane: 'ai',
    status: 'in-progress',
    statusLabel: 'In progress',
    period: '2024 – 2025',
    anchor: 'fishery-advisory',
    summary: 'CNN‑based fish species identification with weather‑aware API integration.',
    facts: ['Built and trained a VGG19 transfer‑learning classifier on 819 images covering 65 species', 'Deployed as a Flask service that also calls the OpenWeather API for context‑aware recommendations'],
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN (VGG19)', 'Flask', 'OpenWeather API'],
    links: [],
  },
  {
    id: 'drug-recommendation',
    cmd: 'drugrec',
    name: 'Drug Recommendation System',
    lane: 'ai',
    status: 'in-development',
    statusLabel: 'In development',
    period: '2023 – 2024',
    anchor: 'drug-recommendation',
    summary: 'NLP‑driven drug suggestion engine for medical symptoms.',
    facts: ['TF‑IDF + Passive‑Aggressive classifier on 50 k reviews, 92 % accuracy across 120 conditions', 'Flask API returns ranked drug suggestions based on user symptom text'],
    tech: ['Python', 'NLP', 'NLTK', 'Flask'],
    links: [],
  },
  {
    id: 'modera-ai',
    cmd: 'modera',
    name: 'Modera AI',
    lane: 'ai',
    status: 'prototype',
    statusLabel: 'Prototype',
    period: '2024 – present',
    anchor: 'modera-ai',
    summary: 'Scalable content‑moderation platform for text and images.',
    facts: ['FastAPI backend with PostgreSQL store and Celery workers (Redis queues)', 'Google Perspective API for toxicity scoring, Prometheus metrics, Docker deployment'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Google Perspective API', 'Redis', 'Prometheus', 'Docker'],
    links: [],
  },
  // Existing additional projects (voicepassport, vtv, etc.) – retained for completeness
  {
    id: 'voicepassport',
    cmd: 'voicepassport',
    name: 'Voice Passport',
    lane: 'ai',
    status: 'prototype',
    statusLabel: 'Prototype',
    period: 'Aug 2026',
    anchor: 'voicepassport',
    summary: 'A portable consent layer for AI voices. Creators define exactly how the voice may be used; AI applications request, get checked, and receive scoped, time‑limited permission.',
    facts: ['Submitted to the AI Passport Ideathon on Devpost', 'Working prototype with a REST API and creator dashboard'],
    tech: ['Node.js (http server)', 'Vanilla JavaScript', 'HTML/CSS'],
    links: [
      { label: 'GitHub', url: 'https://github.com/0KRK0/Egoist-Ideathon-Submission' },
      { label: 'Devpost', url: 'https://devpost.com/software/voice-umlk3g' },
      { label: 'Live demo', url: 'https://voice-passport-egoist-ideathon.onrender.com', note: 'free hosting; first load may be slow' },
    ],
  },
  {
    id: 'vtv',
    cmd: 'vtv',
    name: 'Voice-to-Video',
    lane: 'ai',
    status: 'in-development',
    statusLabel: 'In development',
    period: '2026 – present',
    anchor: 'vtv',
    summary: 'Speak, paste a script or drop a document and get a narrated video back; scenes are planned from meaning, visuals chosen with reasoning, captions and credits included.',
    facts: [],
    tech: [],
    links: [],
  },
];
