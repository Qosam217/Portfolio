// Centralized static portfolio data.
// Edit this file to personalize your bio, experience, projects, videos, and education.
// No database or backend required.

export const profile = {
  name: 'Qosam Imaduddin',
  firstName: 'Qosam',
  lastName: 'Imaduddin',
  eyebrow: 'Software Engineer',
  tagline: 'Engineering adaptable full-stack systems, secure APIs, and containerized microservices that power complex operational workflows.',
  summary: [
    'Reliable software systems do more than ship isolated features, they unify core applications, data layers, and third-party services into one cohesive architecture. Across enterprise web platforms and modular backends, my work brings together ASP.NET MVC, .NET APIs, Java Spring Boot, and Dockerized Node.js microservices to turn intricate business logic into clean, production-ready solutions.',
    'That engineering discipline carries through the entire SDLC: tuning relational queries in MSSQL Server and PostgreSQL, upholding clean code through peer reviews, and driving releases across SIT and UAT to deliver maintainable architectures adaptable to any business domain.'
  ],
  location: 'Indonesian · Open to Global Remote',
  portrait: './images/portrait.jpg',
  portraitAlt: 'Portrait of Qosam Imaduddin, Software Engineer',
  portraitCaption: 'Focused on software development',
  email: 'qosamimaduddin7@gmail.com',
  resumeUrl: './Qosam_Imaduddin_Resume.txt',
  metrics: [
    { value: '1+', label: 'Years Engineering' },
    // { value: '30+', label: 'Shipped Products' },
    // { value: '99.98%', label: 'Production Uptime' }
  ],
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/Qosam217' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/qosam-imaduddin-a21a90209' },
    { id: 'email', label: 'Email', href: 'mailto:qosamimaduddin7@gmail.com' }
  ]
}

// Ordered from newest (top) to oldest (bottom)
export const experiences = [
  // {
  //   id: 'exp-avows',
  //   period: '2024 — Present',
  //   role: 'Staff Frontend Engineer',
  //   organization: 'PT Avows Technologies Indonesia',
  //   location: 'Jakarta - OnSite',
  //   summary:
  //     'Leading frontend platform architecture for Helios’s distributed telemetry suite used by 40,000+ engineers to monitor global Kubernetes clusters in real time.',
  //   highlights: [
  //     'Architected a streaming WebSocket chart engine in Vue 3 & Web Workers, cutting frame drops by 68% under 10k events/sec.',
  //     'Unified 14 micro-frontends onto a single zero-runtime design token layer, reducing bundle sizes by 41%.',
  //     'Mentored 6 senior engineers across UI performance budgets, accessibility audits, and CI release reliability.'
  //   ],
  //   tags: ['Vue 3', 'TypeScript', 'Web Workers', 'Go', 'OpenTelemetry']
  // },
  {
    id: 'exp-dmp',
    period: 'Jun 2025 — Jun 2026',
    role: 'FullStack Developer',
    organization: 'PT Daya Medika Pratama',
    location: 'Bandung · OnSite',
    summary:
      'Maintain and develop app specialized in healthcare IT systems, managing the full SDLC (SIT/UAT) and delivering end-to-end solutions across service.',
    highlights: [
      'Spearheaded the end-to-end development and maintenance of major healthcare systems, managing the software lifecycle including SIT and UAT.',
      'AFYA (Hospital Information System): Engineered a web-based HIS using ASP.NET MVC, DevExpress, and MSSQL Server, enhancing hospital operational workflows.',
      'AFYA API: Architected secure .NET APIs to facilitate seamless data interaction from the core database.',
      'AFYA Microservices: Built resilient microservices utilizing ExpressJS, Node.js, and Docker to integrate the HIS with external third-party services'
    ],
    tags: ['ASP.NET MVC', '.NET APIs', 'MSSQL Server', 'Dockerized Node.js/ExpressJS microservices']
  },
  {
    id: 'exp-xsis',
    period: 'Sep 2024 — Mar 2025',
    role: 'Java Developer Trainee',
    organization: 'PT Xsis Mitra Utama',
    location: 'Jakarta Selatan · OnSite',
    summary:
      'Intensive Spring Boot Bootcamp Graduate & PKWTT IT | Built full-stack patient management system (CareBridge) with Java, Spring Boot & PostgreSQL | Query Optimization & Clean Code.',
    highlights: [
      'Graduated from an intensive 3-month Java Spring Boot Bootcamp, earning a PKWTT contract as an IT Consultant based on technical merit.',
      'Designed and developed CareBridge (Capstone Project), a full-stack patient management and specialist search platform utilizing Java, Spring Boot, PostgreSQL, jQuery, and Bootstrap.',
      'Actively participated in code reviews, resolved system functionality issues, and optimized backend query performance during the development phase.',
    ],
    tags: ['Java Spring Boot', 'PostgreSQL', 'jQuery', 'Bootstrap']
  },
]

// Horizontal carousel items — click any card to open the video preview & full detail modal.
// Supports local MP4/WebM files (videoType: 'local') OR YouTube/Vimeo/Loom links (videoType: 'embed').
export const projects = [
  // {
  //   id: 'proj-pulsegrid',
  //   index: '01',
  //   title: 'PulseGrid',
  //   subtitle: 'Distributed Cloud Telemetry & Latency Observatory',
  //   category: 'Observability Platform',
  //   year: '2025',
  //   role: 'Lead Architect & Frontend Engineer',
  //   image: './images/pulsegrid.jpg',
  //   videoType: 'local',
  //   videoUrl: './videos/pulsegrid.mp4',
  //   videoDuration: '00:06',
  //   shortDescription:
  //     'Real-time cluster observability interface visualizing P50/P90/P99 latency distributions and live global trace streams across 1,400+ nodes.',
  //   overview:
  //     'PulseGrid was built to solve alert fatigue and sluggish trace exploration across multi-region cloud deployments. Instead of polling heavy tables every few seconds, PulseGrid streams compressed telemetry frames into an off-main-thread ring buffer and renders smooth 60fps time-series visualizations.',
  //   highlights: [
  //     'Sub-16ms canvas rendering for live latency quantiles and ingress/egress network throughput.',
  //     'Regional cluster health heatmaps across 6 global zones with instant trace drill-down.',
  //     'Keyboard-first command palette for jumping between services, trace IDs, and alert policies.'
  //   ],
  //   techStack: ['Vue 3', 'Vite', 'Canvas 2D', 'Web Workers', 'Go', 'ClickHouse'],
  //   liveUrl: 'https://pulsegrid-demo.example.com',
  //   repoUrl: 'https://github.com/adrianvance/pulsegrid'
  // },
  // {
  //   id: 'proj-meridian',
  //   index: '02',
  //   title: 'Meridian CI',
  //   subtitle: 'Visual Release Pipeline & Live Code Diff Studio',
  //   category: 'Developer Tooling',
  //   year: '2024',
  //   role: 'Creator & Full-Stack Engineer',
  //   image: './images/meridian-ci.jpg',
  //   videoType: 'local',
  //   videoUrl: './videos/meridian-ci.mp4',
  //   videoDuration: '00:06',
  //   shortDescription:
  //     'Unified deployment DAG visualizer paired with an inline pull-request code diff reviewer for safer canary rollouts.',
  //   overview:
  //     'Engineering teams often switch between three separate tabs during a production release—CI logs, canary traffic graphs, and pull request diffs. Meridian CI merges the release graph and contextual code diff into a single synchronized workspace so reviewers can approve or halt rollouts with full context.',
  //   highlights: [
  //     'Interactive stage-by-stage DAG pipeline tracking build, security scans, staging, and canary traffic splits.',
  //     'Synchronized side-by-side diff inspector with threaded inline review comments.',
  //     'One-click progressive rollout promotion and automated metric rollback thresholds.'
  //   ],
  //   techStack: ['Vue 3', 'TypeScript', 'Pinia', 'WebSockets', 'Node.js', 'Docker'],
  //   liveUrl: 'https://meridian-ci.example.com',
  //   repoUrl: 'https://github.com/adrianvance/meridian-ci'
  // },
  // {
  //   id: 'proj-vaultline',
  //   index: '03',
  //   title: 'Vaultline',
  //   subtitle: 'Multi-Currency Institutional Treasury Platform',
  //   category: 'Fintech Workspace',
  //   year: '2023',
  //   role: 'Senior Frontend Engineer',
  //   image: './images/vaultline.jpg',
  //   videoType: 'local',
  //   videoUrl: './videos/vaultline.mp4',
  //   videoDuration: '00:06',
  //   shortDescription:
  //     'Real-time corporate liquidity and FX analytics workspace spanning 12 currencies and 14 institutional banking accounts.',
  //   overview:
  //     'Treasury directors needed an accurate, consolidated view of cash positions across global banking rails without waiting for manual end-of-day spreadsheet reconciliations. Vaultline delivers live multi-currency balances, 30-day cashflow projections, and instant cross-border wire initiation.',
  //   highlights: [
  //     'Interactive 7D / 30D / 90D / 1Y liquidity forecast charts comparing actuals against projected cashflow.',
  //     'Currency exposure distribution bars and tiered reserve allocation breakdown.',
  //     'Role-based transfer approval queue with exportable CSV and immutable audit trails.'
  //   ],
  //   techStack: ['Vue 3', 'SVG Charts', 'GraphQL', 'PostgreSQL', 'Redis'],
  //   liveUrl: 'https://vaultline.example.com',
  //   repoUrl: 'https://github.com/adrianvance/vaultline'
  // },
  // {
  //   id: 'proj-kestrel',
  //   index: '04',
  //   title: 'Kestrel Docs',
  //   subtitle: 'Interactive GraphQL & REST API Playground',
  //   category: 'Documentation Engine',
  //   year: '2023',
  //   role: 'Author & Maintainer',
  //   image: './images/kestrel-docs.jpg',
  //   videoType: 'local',
  //   videoUrl: './videos/kestrel-docs.mp4',
  //   videoDuration: '00:06',
  //   shortDescription:
  //     'Static-first API documentation portal combining OpenAPI reference guides with a live in-browser request playground.',
  //   overview:
  //     'Kestrel Docs compiles OpenAPI 3.1 and GraphQL schemas into a fast static site with zero database overhead. Developers can inspect endpoint contracts, copy generated cURL/Python snippets, and execute authenticated requests directly from the right-hand inspector pane.',
  //   highlights: [
  //     'Zero-backend static compilation directly from OpenAPI YAML and GraphQL SDL specs.',
  //     'Live request/response playground showing headers, latency timings, and formatted JSON payloads.',
  //     'Instant client-side fuzzy search across endpoints, schemas, and webhook event types.'
  //   ],
  //   techStack: ['Vue 3', 'Vite', 'OpenAPI 3.1', 'GraphQL', 'Prism', 'GitHub Pages'],
  //   liveUrl: 'https://kestrel-docs.example.com',
  //   repoUrl: 'https://github.com/adrianvance/kestrel-docs'
  // }
]

// Ordered from newest (top) to oldest (bottom)
export const education = [
  {
    id: 'edu-uni',
    period: '2020 - 2024',
    role: 'Nuclear Engineering',
    organization: 'Universitas Gadjah Mada',
    location: 'Yogyakarta, Indonesia',
    summary:
      'Built a strong quantitative and computational foundation in reactor design, nuclear reactor analysis, thermal hydraulics, and process engineering. Proficient in Python and Monte Carlo simulations for system modeling, alongside applied expertise in radioisotopes, radiation safety, and measurement systems.',
    highlights: [
      'Research Assistant at Sustainable Energy Research Group.',
      'Laboratory Assitant at Programming Course.'
    ],
    tags: ['GPA 3.12/4.00', 'Monte Carlo Simulation', 'Computational Engineering', 'Nuclear Reactor Analysis', 'Process Engineering', 'Radiation Safety', 'Process Engineering']
  },
  {
    id: 'edu-sma',
    period: '2017 — 2020',
    role: 'Highschool Student',
    organization: 'SMA Negeri 2 Madiun',
    location: 'Madiun, Indonesia',
    summary:
      '',
    highlights: [
      ''
    ],
    //tags: ['GPA 3.86 / 4.00', 'Cum Laude', 'Software Engineering', 'HCI']
  },
]
