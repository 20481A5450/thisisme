## CURRENT STATE
Last updated:    2026-11-01
Working on:      Replacing Rajesh's (R. K. Kona) data with Zohaib Shaik's data across all src/data/ files
Last known good: profile.ts already has Zohaib's identity; no other files have been changed yet
Broken / risky:  All other data files still contain Rajesh's content (Accenture, VVIT, Edinburgh MSc, R. K. Kona)
Do not touch:    Rules.md (forbidden by §2), .git/, node_modules/, any .env files

---

## Session 1 | 2026-11-01

### Goal
Understand the full codebase (vibecoded by Rajesh / R. K. Kona) and prepare to replace all of
Rajesh's personal data with Zohaib Shaik's actual data. No writes were made this session —
waiting for user's explicit approval + actual data to fill in.

---

### What Was Read (all read-only, no changes)

| File | What it contains (Rajesh's data) |
|---|---|
| `src/data/profile.ts` | ✅ ALREADY has Zohaib's name, email, GitHub, LinkedIn, role |
| `src/data/experience.ts` | ❌ Still Rajesh: Marelli placeholder exists but bullets are generic |
| `src/data/skills.ts` | ❌ Still Rajesh: Accenture, LexoraAI, TSS internship, Edinburgh MSc modules |
| `src/data/projects.ts` | ❌ Still Rajesh: LexoraAI, Atlas, ownVoicz, Voice Passport, Voice-to-Video, archive builds |
| `src/data/education.ts` | ❌ Still Rajesh: Edinburgh MSc modules (MLP, TTDS, MLS, HCI, BDL, ACP, DISS) + VVIT BTech CSE |
| `src/data/certifications.ts` | ❌ Still Rajesh: MS Azure, Salesforce PD1/Admin/App Builder, AWS Academy, UCSD Java, Meta courses |
| `src/data/research.ts` | ❌ Still Rajesh: R. K. Kona as author, IJCRT 2024, IRJET 2023 papers, VTV preprint |
| `src/data/awards.ts` | ❌ Still Rajesh: Accenture Cheer Award, Client recognition, Rank 2/66 VVIT, SOF Gold |
| `src/data/timeline.ts` | ❌ Still Rajesh: entire git-log-style career graph from 2019 to 2027 |
| `src/data/world.ts` | ❌ Still Rajesh: worldHub name = 'ZOHAIB' (ok), but zones reference Accenture, Edinburgh, etc. |
| `src/data/commands.ts` | ❌ `neofetch` description says "Rajesh edition"; `sudo hire rajesh` in README |
| `README.md` | ❌ Says `sudo hire rajesh`, `Rajesh_Kumar_Kona_CV.pdf`, references `0krk0.github.io` |

---

### Codebase Architecture (Agent Memory)

```
thisisme/
├── index.html                  SEO, Open Graph, JSON-LD Person schema
├── vite.config.ts              Vite build config, prerender script
├── src/
│   ├── data/                   ← THE ONLY PLACE TO EDIT CONTENT
│   │   ├── profile.ts          identity, site URL, links, channels
│   │   ├── experience.ts       numbers[], pipeline[], workBullets[], roles[]
│   │   ├── skills.ts           evidence[] + skills[] (group → items → evidence refs)
│   │   ├── projects.ts         projects[], archive[], atlasStages[], voicePillars[], vtv{}, voicePassport{}
│   │   ├── education.ts        msc{} (modules[]), btech{}
│   │   ├── certifications.ts   credentials[] with Credential interface
│   │   ├── research.ts         papers[]
│   │   ├── awards.ts           awards[], community[]
│   │   ├── timeline.ts         lanes[], commits[] (the git-log career graph)
│   │   ├── world.ts            worldHub, zones[], quests[], progressGoals, worldAssets
│   │   ├── commands.ts         commandList[], openTargets{}
│   │   └── index.ts            re-exports all above
│   ├── render.ts               ~56KB HTML renderer — reads all data files, outputs page HTML
│   ├── main.ts                 ~30KB interaction layer — ⌘K palette, mode router, interactions
│   ├── styles.css              ~85KB design tokens + all styles
│   ├── entry-server.ts         SSR entry
│   ├── ui/                     UI helpers
│   │   ├── core.ts             base helpers
│   │   ├── terminal.ts         terminal shell logic
│   │   ├── explorer.ts         file-tree explorer
│   │   ├── tree.ts             tree render
│   │   ├── modes.ts            mode router (web/terminal/explorer/world)
│   │   ├── voicepassport.ts    Voice Passport UI
│   │   └── vtv.ts              Voice-to-Video UI
│   └── world/
│       └── world.ts            ~56KB Canvas 2D isometric world engine (lazy-loaded)
├── scripts/
│   └── prerender.mjs           Injects rendered HTML into dist/index.html at build time
└── public/
    ├── credentials/            Certificate WebP images (full + thumb)
    ├── papers/                 PDF papers + HTML landing pages
    ├── world/                  Optional world backdrop images
    ├── og.png                  Social share image 1200×630
    ├── favicon.svg
    └── robots.txt, sitemap.xml
```

**Key design principle:** Every view (web page, terminal, explorer, world game) reads from
`src/data/`. To change any displayed content, ONLY edit files in `src/data/`. Do not touch
`render.ts` or `main.ts` unless changing layout/behaviour, not content.

---

### Zohaib's Data Already Confirmed (from profile.ts — already correct)

```typescript
// src/data/profile.ts — ALREADY CORRECT, DO NOT CHANGE
site.name         = 'Zohaib Shaik'
site.role         = 'AI & Data Science Engineer'
site.focus        = 'Artificial Intelligence · Data Science · Automotive Engineering'
site.location     = 'Bangalore, Karnataka, India'
site.email        = 'shaikzohaibgec@gmail.com'
site.links.github = 'https://github.com/20481A5450'
site.links.linkedin = 'https://www.linkedin.com/in/zohaib-shaik-1a8877216/'

identity.name     = 'Zohaib Shaik'
identity.role     = 'AI & Data Science Engineer'
identity.currently = ['B.Tech in Artificial Intelligence and Data Science', 'Seshadri Rao Gudlavallu Engineering College']
identity.background = '1.2 years of experience at Marelli, a leading automotive company'
```

---

### What Rajesh's Data Looks Like (to be replaced)

**Author credits in research.ts:**
- `authors: ['R. K. Kona']` → replace with Zohaib's actual papers or clear

**Education (education.ts):**
- Edinburgh MSc (MLP, TTDS, MLS, HCI, BDL, ACP, DISS) → NOT Zohaib's (Zohaib has B.Tech AI&DS at SRGEC)
- BTech in data as: `degree: 'B.Tech, Artificial Intelligence and Data Science'`, `school: 'Seshadri Rao Gudlavallu Engineering College'` → this part IS Zohaib's but needs verification

**Awards (awards.ts):**
- Accenture Cheer Award, Client recognition, Rank 2/66 VVIT → Rajesh's, NOT Zohaib's

**Timeline (timeline.ts):**
- Full career from 2019 (SOF Gold) → Edinburgh 2026 → 2027 Dissertation → all Rajesh's

**Skills evidence (skills.ts):**
- `accenture` evidence item → Rajesh's employer
- Edinburgh MSc modules (m-ml, m-bdl, m-acp) → Rajesh's education
- YouTube teaching lane → Rajesh's activity

**Projects (projects.ts):**
- LexoraAI, Atlas, ownVoicz, Voice Passport, Voice-to-Video → all Rajesh's builds
- Archive projects (Fund Mgmt, Web3 Bookstore, IoT Home, AIDER) → Rajesh's BTech CSE projects

**Certifications (certifications.ts):**
- MS Azure (DevOps Expert, Azure Dev Associate, Azure AI Engineer) → Rajesh's, verify via Rajesh's Trailblazer
- Salesforce PD1, Admin, App Builder, 13 Superbadges → `trailblazer/rajeshkumarkrk`

---

### Open Blockers — WAITING ON USER

The following information is needed before any file can be edited:

1. **Zohaib's projects** — What projects has Zohaib built? (to replace LexoraAI, Atlas, etc.)
2. **Zohaib's Marelli experience** — What did Zohaib do at Marelli? Specific accomplishments?
3. **Zohaib's skills/tech stack** — What technologies does Zohaib know and use?
4. **Zohaib's certifications** — Which certifications does Zohaib hold?
5. **Zohaib's research/papers** — Any published papers, or should research section be cleared?
6. **Zohaib's awards/recognition** — Any awards or community activity?
7. **Zohaib's timeline milestones** — Career milestones from beginning to now?
8. **GitHub username for deployment** — Currently `0krk0.github.io`; should it be `20481A5450`?
9. **CV PDF** — Does Zohaib have a CV PDF to link? (currently `cvPath: null`)

---

### Decisions Made This Session

- **Read before write** (Rules §1.1): All files read-only. No edits made.
- **Permission model respected** (Rules §1.2): Sent PERMISSION REQUEST block before any write.
- **Profile.ts is the source of truth** for what is already Zohaib's.
- **Strategy**: Edit only `src/data/` files. `render.ts` and `main.ts` only need changes if
  we want to rename section labels or add new section types.

---

### Files Changed This Session
- NONE (read-only session)

---

### Next Steps
1. User provides their personal data (projects, experience, skills, certs, awards, timeline)
2. User grants permission for the PERMISSION REQUEST already submitted
3. Agent replaces all Rajesh-specific data in the 10 data files listed above
4. Agent updates README.md (`sudo hire rajesh` → Zohaib, `Rajesh_Kumar_Kona_CV.pdf` → Zohaib)
5. Agent proposes session_notes.md update for Session 2

---

### Notes for the Agent (Future Sessions)

- **DO NOT edit `render.ts`, `main.ts`, `styles.css`, or `world/world.ts`** unless
  explicitly asked — these are the engine, not the content.
- **`src/data/index.ts`** just re-exports all data files. No content there.
- **`profile.ts` is already correct** — Zohaib's name, email, GitHub, LinkedIn are live.
  Do not overwrite this file's identity block.
- **worldHub.name is already `'ZOHAIB'`** in `world.ts` — correct, keep it.
- **The `evidence[]` array in `skills.ts`** uses IDs that cross-reference into
  `projects.ts`, `certifications.ts`, etc. When you replace content, keep IDs consistent
  or update cross-references.
- **`certifications.ts` has `verify: 'https://www.salesforce.com/trailblazer/rajeshkumarkrk'`**
  on multiple entries — every one of these must be updated or removed.
- **`research.ts` uses `authors: ['R. K. Kona']`** — replace or clear all.
- **`commands.ts` line 10**: `neofetch` says "Rajesh edition" → needs updating.
- **`README.md` line 96**: says `sudo hire rajesh` → update to Zohaib's name.
- **The world's YouTube Studio zone** (`studio` zone in `world.ts`) references channels
  that are Rajesh's (DSA Daily, The Infinite Machine, UK Diaries Telugu). Confirm or replace.
- **`awards.ts` index positions** are referenced in `world.ts` exhibits by index number
  (e.g. `ref: { type: 'award', index: 2 }`). When replacing awards[], update world.ts
  indices accordingly.
- **`education.ts` MSc block** is entirely Rajesh's Edinburgh MSc. Zohaib has B.Tech
  AI&DS at SRGEC (2020-2024). The `msc` export must be removed or replaced with
  Zohaib's higher education if any. If no MSc, the world's `edinburgh` zone in `world.ts`
  also needs to be removed or repurposed.
- The build system: `npm run dev` → localhost:5173. No state changes needed to run.
