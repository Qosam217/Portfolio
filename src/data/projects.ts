import type { Project } from '../types/portfolio';

/**
 * TODO (Owner Input Required):
 * Candidate projects listed in design spec Section 9.
 * Verify each project's status, purpose, features, tech stack, and links.
 * Upload thumbnails to `portfolio-media/projects/thumbnails/<id>.webp`
 * and demo videos to `portfolio-media/projects/videos/<id>.mp4`.
 * Keep descriptions concise so desktop modals fit cleanly without vertical scrolling.
 */
export const projectsData: Project[] = [
  {
    id: 'atelier',
    name: 'Atelier',
    subtitle: 'Personal Worldbuilding Application',
    summary: 'Structured workspace for organizing fictional worlds, lore, and interconnected notes.',
    purpose:
      '[Owner to verify] A personal worldbuilding application designed to organize lore entries, relationships, and project assets in a structured workspace.',
    features: [
      '[Verified key feature #1 — concise single line]',
      '[Verified key feature #2 — concise single line]',
      '[Verified key feature #3 — concise single line]',
    ],
    technologies: ['TypeScript', 'React', 'Supabase'],
    thumbnailPath: undefined, // Example: 'projects/thumbnails/atelier.webp'
    videoPath: undefined, // Example: 'projects/videos/atelier.mp4'
    repositoryVisibility: 'private',
    status: 'in-progress',
    isPlaceholder: true,
  },
  {
    id: 'qmplayer',
    name: 'QMPlayer',
    subtitle: 'Native Android Music Player',
    summary: 'Native Android audio player focused on clean local library playback.',
    purpose:
      '[Owner to verify] A native Android music player built to deliver responsive local media browsing and distraction-free playback.',
    features: [
      '[Verified key feature #1 — concise single line]',
      '[Verified key feature #2 — concise single line]',
      '[Verified key feature #3 — concise single line]',
    ],
    technologies: ['Kotlin', 'Android SDK'],
    thumbnailPath: undefined, // Example: 'projects/thumbnails/qmplayer.webp'
    videoPath: undefined, // Example: 'projects/videos/qmplayer.mp4'
    repositoryVisibility: 'private',
    status: 'in-progress',
    isPlaceholder: true,
  },
  {
    id: 'crab-news',
    name: 'Crab News',
    subtitle: 'Indonesian News Crawler & Keyword Aggregation',
    summary: 'Automated crawler and keyword aggregation pipeline for Indonesian news sources.',
    purpose:
      '[Owner to verify] A news crawling and keyword aggregation tool for collecting and surfacing topical trends across Indonesian news outlets.',
    features: [
      '[Verified key feature #1 — concise single line]',
      '[Verified key feature #2 — concise single line]',
      '[Verified key feature #3 — concise single line]',
    ],
    technologies: ['Rust', 'PostgreSQL'],
    thumbnailPath: undefined, // Example: 'projects/thumbnails/crab-news.webp'
    videoPath: undefined, // Example: 'projects/videos/crab-news.mp4'
    repositoryVisibility: 'private',
    status: 'in-progress',
    isPlaceholder: true,
  },
  {
    id: 'cpp-physics-engine',
    name: 'C++ Physics Engine',
    subtitle: 'Computational Physics Simulation',
    summary: 'Custom C++ simulation engine exploring numerical integration and physical modeling.',
    purpose:
      '[Owner to verify] A computational physics simulation project implementing core mechanics and real-time visualization in C++.',
    features: [
      '[Verified key feature #1 — concise single line]',
      '[Verified key feature #2 — concise single line]',
      '[Verified key feature #3 — concise single line]',
    ],
    technologies: ['C++', 'CMake'],
    thumbnailPath: undefined, // Example: 'projects/thumbnails/cpp-physics-engine.webp'
    videoPath: undefined, // Example: 'projects/videos/cpp-physics-engine.mp4'
    repositoryVisibility: 'private',
    status: 'in-progress',
    isPlaceholder: true,
  },
];
