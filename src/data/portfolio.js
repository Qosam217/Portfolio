// Centralized static portfolio data.
// Edit this file to personalize your bio, experience, projects, videos, and education.
// No database or backend required.

export const profile = {
  name: 'Adrian Vance',
  firstName: 'Adrian',
  lastName: 'Vance',
  eyebrow: 'SENIOR FULL-STACK & FRONTEND ENGINEER',
  tagline: 'Building resilient web architectures, real-time interfaces, and developer tools that scale cleanly.',
  summary: [
    'I design and engineer high-throughput web applications with a focus on clarity, low-latency interactions, and maintainable frontend systems. Over the past seven years, I have led frontend architecture for cloud observability platforms, institutional fintech dashboards, and developer workflow tools.',
    'My approach pairs systems thinking with disciplined interface craft—turning dense operational data into responsive, dependable products teams rely on every day.'
  ],
  location: 'Singapore · Open to Global Remote',
  portrait: './images/portrait.jpg',
  portraitAlt: 'Portrait of Adrian Vance, Senior Full-Stack & Frontend Engineer',
  portraitCaption: 'Focused on frontend systems, observability & DX',
  email: 'hello@adrianvance.dev',
  resumeUrl: './Adrian_Vance_Resume.txt',
  metrics: [
    { value: '7+', label: 'Years Engineering' },
    { value: '30+', label: 'Shipped Products' },
    { value: '99.98%', label: 'Production Uptime' }
  ],
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/adrianvance' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/adrianvance' },
    { id: 'email', label: 'Email', href: 'mailto:hello@adrianvance.dev' }
  ]
}

// Ordered from newest (top) to oldest (bottom)
export const experiences = [
  {
    id: 'exp-helios',
    period: '2024 — Present',
    role: 'Staff Frontend Engineer',
    organization: 'Helios Cloud Systems',
    location: 'Singapore (Hybrid)',
    summary:
      'Leading frontend platform architecture for Helios’s distributed telemetry suite used by 40,000+ engineers to monitor global Kubernetes clusters in real time.',
    highlights: [
      'Architected a streaming WebSocket chart engine in Vue 3 & Web Workers, cutting frame drops by 68% under 10k events/sec.',
      'Unified 14 micro-frontends onto a single zero-runtime design token layer, reducing bundle sizes by 41%.',
      'Mentored 6 senior engineers across UI performance budgets, accessibility audits, and CI release reliability.'
    ],
    tags: ['Vue 3', 'TypeScript', 'Web Workers', 'Go', 'OpenTelemetry']
  },
  {
    id: 'exp-northstar',
    period: '2022 — 2024',
    role: 'Senior Full-Stack Engineer',
    organization: 'Northstar Financial Labs',
    location: 'Jakarta · Remote',
    summary:
      'Owned end-to-end delivery of multi-currency liquidity and institutional cashflow workflows processing over $120M in monthly treasury volume.',
    highlights: [
      'Built an interactive cashflow forecasting canvas and cross-border FX settlement workflow with deterministic audit logs.',
      'Redesigned API caching and optimistic state sync, bringing p95 page transitions down from 940ms to 180ms.',
      'Partnered with security & compliance teams to pass SOC 2 Type II controls with zero frontend findings.'
    ],
    tags: ['Vue.js', 'Node.js', 'PostgreSQL', 'GraphQL', 'Docker']
  },
  {
    id: 'exp-vektor',
    period: '2020 — 2022',
    role: 'Full-Stack Web Engineer',
    organization: 'Vektor Digital Studio',
    location: 'Bandung, Indonesia',
    summary:
      'Engineered bespoke SaaS platforms, analytics portals, and interactive product launches for Southeast Asian technology startups.',
    highlights: [
      'Delivered 12 production client applications from technical scoping to zero-downtime deployment.',
      'Created an internal Vue component starter kit that shortened new project setup time by 50%.',
      'Integrated automated visual regression tests into GitHub Actions across all active client repositories.'
    ],
    tags: ['Vue 2 / 3', 'Express', 'REST APIs', 'GitHub Actions', 'CSS Architecture']
  },
  {
    id: 'exp-karsa',
    period: '2019 — 2020',
    role: 'Junior Frontend Developer',
    organization: 'Karsa Interactive',
    location: 'Bandung, Indonesia',
    summary:
      'Built responsive web interfaces, modular landing experiences, and internal editorial CMS tooling for media and commerce clients.',
    highlights: [
      'Translated complex Figma specifications into semantic, WCAG AA-compliant HTML, CSS, and vanilla JavaScript.',
      'Optimized image pipelines and critical rendering paths, lifting Lighthouse performance scores from 62 to 96.'
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Webpack', 'REST']
  }
]

// Horizontal carousel items — click any card to open the video preview & full detail modal.
// Supports local MP4/WebM files (videoType: 'local') OR YouTube/Vimeo/Loom links (videoType: 'embed').
export const projects = [
  {
    id: 'proj-pulsegrid',
    index: '01',
    title: 'PulseGrid',
    subtitle: 'Distributed Cloud Telemetry & Latency Observatory',
    category: 'Observability Platform',
    year: '2025',
    role: 'Lead Architect & Frontend Engineer',
    image: './images/pulsegrid.jpg',
    videoType: 'local',
    videoUrl: './videos/pulsegrid.mp4',
    videoDuration: '00:06',
    shortDescription:
      'Real-time cluster observability interface visualizing P50/P90/P99 latency distributions and live global trace streams across 1,400+ nodes.',
    overview:
      'PulseGrid was built to solve alert fatigue and sluggish trace exploration across multi-region cloud deployments. Instead of polling heavy tables every few seconds, PulseGrid streams compressed telemetry frames into an off-main-thread ring buffer and renders smooth 60fps time-series visualizations.',
    highlights: [
      'Sub-16ms canvas rendering for live latency quantiles and ingress/egress network throughput.',
      'Regional cluster health heatmaps across 6 global zones with instant trace drill-down.',
      'Keyboard-first command palette for jumping between services, trace IDs, and alert policies.'
    ],
    techStack: ['Vue 3', 'Vite', 'Canvas 2D', 'Web Workers', 'Go', 'ClickHouse'],
    liveUrl: 'https://pulsegrid-demo.example.com',
    repoUrl: 'https://github.com/adrianvance/pulsegrid'
  },
  {
    id: 'proj-meridian',
    index: '02',
    title: 'Meridian CI',
    subtitle: 'Visual Release Pipeline & Live Code Diff Studio',
    category: 'Developer Tooling',
    year: '2024',
    role: 'Creator & Full-Stack Engineer',
    image: './images/meridian-ci.jpg',
    videoType: 'local',
    videoUrl: './videos/meridian-ci.mp4',
    videoDuration: '00:06',
    shortDescription:
      'Unified deployment DAG visualizer paired with an inline pull-request code diff reviewer for safer canary rollouts.',
    overview:
      'Engineering teams often switch between three separate tabs during a production release—CI logs, canary traffic graphs, and pull request diffs. Meridian CI merges the release graph and contextual code diff into a single synchronized workspace so reviewers can approve or halt rollouts with full context.',
    highlights: [
      'Interactive stage-by-stage DAG pipeline tracking build, security scans, staging, and canary traffic splits.',
      'Synchronized side-by-side diff inspector with threaded inline review comments.',
      'One-click progressive rollout promotion and automated metric rollback thresholds.'
    ],
    techStack: ['Vue 3', 'TypeScript', 'Pinia', 'WebSockets', 'Node.js', 'Docker'],
    liveUrl: 'https://meridian-ci.example.com',
    repoUrl: 'https://github.com/adrianvance/meridian-ci'
  },
  {
    id: 'proj-vaultline',
    index: '03',
    title: 'Vaultline',
    subtitle: 'Multi-Currency Institutional Treasury Platform',
    category: 'Fintech Workspace',
    year: '2023',
    role: 'Senior Frontend Engineer',
    image: './images/vaultline.jpg',
    videoType: 'local',
    videoUrl: './videos/vaultline.mp4',
    videoDuration: '00:06',
    shortDescription:
      'Real-time corporate liquidity and FX analytics workspace spanning 12 currencies and 14 institutional banking accounts.',
    overview:
      'Treasury directors needed an accurate, consolidated view of cash positions across global banking rails without waiting for manual end-of-day spreadsheet reconciliations. Vaultline delivers live multi-currency balances, 30-day cashflow projections, and instant cross-border wire initiation.',
    highlights: [
      'Interactive 7D / 30D / 90D / 1Y liquidity forecast charts comparing actuals against projected cashflow.',
      'Currency exposure distribution bars and tiered reserve allocation breakdown.',
      'Role-based transfer approval queue with exportable CSV and immutable audit trails.'
    ],
    techStack: ['Vue 3', 'SVG Charts', 'GraphQL', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://vaultline.example.com',
    repoUrl: 'https://github.com/adrianvance/vaultline'
  },
  {
    id: 'proj-kestrel',
    index: '04',
    title: 'Kestrel Docs',
    subtitle: 'Interactive GraphQL & REST API Playground',
    category: 'Documentation Engine',
    year: '2023',
    role: 'Author & Maintainer',
    image: './images/kestrel-docs.jpg',
    videoType: 'local',
    videoUrl: './videos/kestrel-docs.mp4',
    videoDuration: '00:06',
    shortDescription:
      'Static-first API documentation portal combining OpenAPI reference guides with a live in-browser request playground.',
    overview:
      'Kestrel Docs compiles OpenAPI 3.1 and GraphQL schemas into a fast static site with zero database overhead. Developers can inspect endpoint contracts, copy generated cURL/Python snippets, and execute authenticated requests directly from the right-hand inspector pane.',
    highlights: [
      'Zero-backend static compilation directly from OpenAPI YAML and GraphQL SDL specs.',
      'Live request/response playground showing headers, latency timings, and formatted JSON payloads.',
      'Instant client-side fuzzy search across endpoints, schemas, and webhook event types.'
    ],
    techStack: ['Vue 3', 'Vite', 'OpenAPI 3.1', 'GraphQL', 'Prism', 'GitHub Pages'],
    liveUrl: 'https://kestrel-docs.example.com',
    repoUrl: 'https://github.com/adrianvance/kestrel-docs'
  }
]

// Ordered from newest (top) to oldest (bottom)
export const education = [
  {
    id: 'edu-eth',
    period: '2023',
    role: 'Executive Certificate in Distributed Cloud Systems',
    organization: 'ETH Zürich — Continuing Education',
    location: 'Remote Program',
    summary:
      'Focused on fault-tolerant distributed architectures, observability telemetry, consensus protocols, and high-availability web infrastructure.',
    highlights: [
      'Completed capstone architecture analyzing sub-50ms edge caching patterns for telemetry dashboards.',
      'Graduated in the top 5% of cohort assessments.'
    ],
    tags: ['Distributed Systems', 'Cloud Native', 'Observability']
  },
  {
    id: 'edu-itb',
    period: '2015 — 2019',
    role: 'B.Sc. in Computer Science (Informatics Engineering)',
    organization: 'Institut Teknologi Bandung (ITB)',
    location: 'Bandung, Indonesia',
    summary:
      'Graduated Cum Laude (GPA 3.86 / 4.00) specializing in Software Engineering, Human-Computer Interaction, and Web Systems.',
    highlights: [
      'Undergraduate Thesis: "Low-Latency Client-Side Visualization Strategies for Streaming Time-Series Telemetry".',
      'Lead Organizer of the Annual Software Engineering Workshop and Teaching Assistant for Algorithms & Data Structures.'
    ],
    tags: ['GPA 3.86 / 4.00', 'Cum Laude', 'Software Engineering', 'HCI']
  },
  {
    id: 'edu-hs',
    period: '2012 — 2015',
    role: 'High School Diploma — Science & Informatics Track',
    organization: 'SMAN 3 Bandung',
    location: 'Bandung, Indonesia',
    summary:
      'Built strong foundations in discrete mathematics, competitive programming, and early web development.',
    highlights: [
      'Provincial Finalist, National Science Olympiad in Informatics (OSN Komputer).',
      'Co-founded the student coding club teaching HTML, CSS, and algorithmic problem solving.'
    ],
    tags: ['Competitive Programming', 'Mathematics', 'Web Fundamentals']
  }
]
