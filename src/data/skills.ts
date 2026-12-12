import type { SkillCategory } from '../types/portfolio';

/**
 * TODO (Owner Input Required):
 * Verify and replace with your actual technical skills grouped by category.
 * Per design spec, do not add arbitrary percentage proficiency bars.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    skills: ['TypeScript', 'Java', 'C++', 'Python'],
  },
  {
    id: 'backend',
    name: 'Backend & Frameworks',
    skills: ['Spring Boot', 'Node.js', 'REST APIs'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    skills: ['React', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    id: 'database',
    name: 'Database',
    skills: ['PostgreSQL', 'Supabase', 'SQL'],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    skills: ['Git', 'Docker', 'Vercel', 'Linux'],
  },
];
